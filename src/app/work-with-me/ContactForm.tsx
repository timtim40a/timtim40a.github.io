"use client";
import { useActionState } from "react";
import { sendMessage, type ContactState } from "./actions";
import styles from "./workWithMe.module.css";

const needs = [
    "Site review",
    "One-page site",
    "Your design, my build",
    "Designed and built by me",
    "Not sure yet",
];

export default function ContactForm() {
    const [state, action, pending] = useActionState<ContactState, FormData>(
        sendMessage,
        {}
    );

    // Props linking a required field to its inline error, when it has one.
    function fieldProps(name: "name" | "email" | "message") {
        return {
            id: name,
            name,
            required: true,
            defaultValue: state.values?.[name],
            "aria-invalid": Boolean(state.errors?.[name]),
            "aria-describedby": state.errors?.[name]
                ? `${name}-error`
                : undefined,
        };
    }
    function error(name: "name" | "email" | "message") {
        const message = state.errors?.[name];
        return message && <span id={`${name}-error`}>{message}</span>;
    }

    return (
        <form action={action} noValidate className={styles.form}>
            <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input
                    {...fieldProps("name")}
                    autoComplete="name"
                    placeholder="your name ..."
                />
                {error("name")}
            </div>
            <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input
                    {...fieldProps("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="your email ..."
                />
                {error("email")}
            </div>
            <div className={styles.field}>
                <label htmlFor="need">What do you need?</label>
                <select id="need" name="need" defaultValue={state.values?.need}>
                    {needs.map((need) => (
                        <option key={need}>{need}</option>
                    ))}
                </select>
            </div>
            <div className={styles.field}>
                <label htmlFor="budget">Rough budget</label>
                <input
                    id="budget"
                    name="budget"
                    defaultValue={state.values?.budget}
                />
            </div>
            <div className={`${styles.field} ${styles.message}`}>
                <label htmlFor="message">Message</label>
                <textarea
                    {...fieldProps("message")}
                    rows={8}
                    placeholder="your message ..."
                />
                {error("message")}
            </div>
            <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="website">Leave this empty</label>
                <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>
            <button type="submit" className={styles.send} disabled={pending}>
                Send
            </button>
            <p role="status">{state.status}</p>
        </form>
    );
}
