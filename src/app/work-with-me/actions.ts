"use server";

export type ContactState = {
    status?: string;
    errors?: Partial<Record<"name" | "email" | "message", string>>;
    values?: Record<string, string>;
};

export async function sendMessage(
    _: ContactState,
    form: FormData
): Promise<ContactState> {
    const values = Object.fromEntries(
        [...form].map(([key, value]) => [key, String(value).trim()])
    );
    const sent = "Thanks, your message has been sent.";

    // Honeypot: people never see the "website" field, bots fill it in.
    if (values.website) return { status: sent };

    const errors: ContactState["errors"] = {};
    if (!values.name) errors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email ?? ""))
        errors.email = "Please enter a valid email address.";
    if (!values.message) errors.message = "Please write a message.";
    if (Object.keys(errors).length)
        return { errors, values, status: "Please fix the fields above." };

    // Sent through Resend; replying to the email answers the visitor.
    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from: "Website <contact@timtimsays.art>",
            to: process.env.CONTACT_TO,
            reply_to: values.email,
            subject: `Work with me: ${values.name}`,
            text: ["name", "email", "need", "budget", "message"]
                .map((key) => `${key}: ${values[key] ?? ""}`)
                .join("\n"),
        }),
    });
    if (!res.ok)
        return {
            values,
            status: "Sorry, that didn't send. Please email me instead.",
        };
    return { status: sent };
}
