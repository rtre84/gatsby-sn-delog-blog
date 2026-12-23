import React, { useState } from "react"
import Helmet from "react-helmet"
import { graphql, navigate } from "gatsby"
import Layout from "../components/layout"

const FORM_NAME = "contact"

// Netlify Forms expects a URL-encoded body, not JSON.
const encode = (form) => new URLSearchParams(new FormData(form)).toString()

const ContactPage = () => {
    const [status, setStatus] = useState("idle")

    const handleSubmit = (event) => {
        event.preventDefault()
        const form = event.target
        setStatus("sending")

        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: encode(form),
        })
            .then((response) => {
                if (!response.ok) throw new Error(`Form submission failed: ${response.status}`)
                navigate(form.getAttribute("action"))
            })
            .catch(() => setStatus("error"))
    }

    return (
        <Layout>
            <Helmet>
                <title>Contact — "Serving Niches"</title>
            </Helmet>
            <div className="two-grids -contact">
                <div className="post-thumbnail" style={{
                    backgroundImage: `url('/assets/alexander-andrews-HgUDpaGPTEA-unsplash.jpg')`,
                    marginBottom: 0
                }}>
                    <h1 className="post-title">Get in Touch</h1>
                    <p>Let me help you kick start your next project &rarr;</p>
                </div>
                <div>
                    <form
                        name={FORM_NAME}
                        method="POST"
                        action="/thanks/"
                        data-netlify="true"
                        netlify-honeypot="bot-field"
                        data-netlify-recaptcha="true"
                        className="form-container"
                        onSubmit={handleSubmit}
                    >
                        <input type="hidden" name="form-name" value={FORM_NAME} />
                        {/* Honeypot: hidden from people, filled in by bots. Netlify drops any submission that fills it. */}
                        <p style={{ display: "none" }} aria-hidden="true">
                            <label>
                                Don’t fill this out if you’re human:{" "}
                                <input name="bot-field" tabIndex="-1" autoComplete="off" />
                            </label>
                        </p>
                        <div>
                            <label htmlFor="w3lName">Name</label>
                            <input type="text" name="name" id="w3lName" required/>
                        </div>
                        <div>
                            <label htmlFor="w3lSender">Email</label>
                            <input type="email" name="email" id="w3lSender" required/>
                        </div>
                        <div>
                            <label htmlFor="w3lSubject">Subject</label>
                            <input type="text" name="subject" id="w3lSubject"/>
                        </div>
                        <div>
                            <label htmlFor="w3lMessage">Message</label>
                            <textarea name="message" id="w3lMessage" required></textarea>
                        </div>
                        {/*
                          Netlify injects its reCAPTCHA widget into this div when it post-processes
                          the deployed HTML. dangerouslySetInnerHTML stops React from clearing that
                          injected markup when the page hydrates.
                        */}
                        <div
                            data-netlify-recaptcha="true"
                            dangerouslySetInnerHTML={{ __html: "" }}
                            suppressHydrationWarning
                        />
                        {status === "error" && (
                            <p role="alert">
                                Sorry, your message didn’t go through. Please complete the check above and try again.
                            </p>
                        )}
                        <div style={{display: "flex", justifyContent: "flex-end"}}>
                            <input
                                type="submit"
                                className="button"
                                style={{marginRight: 0}}
                                value={status === "sending" ? "Sending…" : "Submit"}
                                disabled={status === "sending"}
                            />
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    )
}

export default ContactPage


export const pageQuery = graphql`
    query ContactPageQuery{
        site {
            siteMetadata {
                title
                description
            }
        }
    }
`
