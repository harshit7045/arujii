import { Container } from "@/components/ui/container"

export default function PrivacyPolicy() {
    return (
        <section className="py-24 bg-neutral-900 min-h-screen">
            <Container>
                <div className="max-w-4xl mx-auto space-y-8 text-neutral-300">
                    <h1 className="text-4xl font-bold text-white mb-8">Ambanax Privacy Policy</h1>
                    <p className="text-lg text-neutral-400">Effective date: 01/10/2025</p>

                    <div className="space-y-4">
                        <p>
                            Welcome to Ambanax the App, we, us, our. Ambanax is founded by Dr. Chandana Malakar the Founder Controller.
                            We are committed to protecting your privacy and ensuring the security of your personal data.
                            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Ambanax system,
                            which includes three interfaces used for pre-hospital diagnosis inside ambulances before patients reach the hospital.
                            If you do not agree with the terms below, please do not use the App or its services.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">1. Definitions</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Scope:</strong> User you your any person patient, paramedic, hospital staff using Ambanax’s interfaces. This Policy applies to data collected via our mobile app, backend servers, APIs, offline capture in ambulances, and related web services.</li>
                            <li><strong>Personal Data / Personal Information:</strong> information that identifies or can identify you directly or indirectly.</li>
                            <li><strong>Health Data / Sensitive Health Data:</strong> medical/clinical details, vital signs, diagnosis, test results, etc.</li>
                            <li><strong>Interfaces / Modules:</strong> the three parts of Ambanax used in ambulances e.g. paramedic interface, remote physician interface, hospital interface.</li>
                            <li><strong>Controller / Processor:</strong> Ambanax and its agents determine processing purposes and means.</li>
                            <li><strong>Third Parties:</strong> external service providers, partner hospitals, analytics providers, regulatory authorities, etc.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">2. What Information We Collect</h2>
                        <p>We collect various types of information, including:</p>

                        <h3 className="text-xl font-medium text-white mt-4">a) Information You Provide</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Identity contact data:</strong> name, age, gender, contact phone, address, emergency contact.</li>
                            <li><strong>Health medical data:</strong> symptoms, medical history, vitals e.g. ECG, blood pressure, SpO2, images or scans, diagnostic notes, medication, lab test results.</li>
                            <li><strong>Usage Device data:</strong> device identifiers, operating system version, app version, logs, timestamp, network info.</li>
                            <li><strong>Location data:</strong> real-time and historical GPS coordinates of the ambulance, route, geolocation metadata.</li>
                            <li><strong>Communication data:</strong> call logs, chat transcripts, video/audio exchanges done in the app bw if used.</li>
                            <li><strong>Consent authentication data:</strong> login credentials, digital signatures, consent forms, biometric identifiers if employed.</li>
                        </ul>

                        <h3 className="text-xl font-medium text-white mt-4">b) Automatically Collected Data</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Analytics information:</strong> e.g. which modules are used, latency, errors.</li>
                            <li>Crash reports, usage metrics.</li>
                            <li>Network telemetry, performance metrics.</li>
                        </ul>

                        <h3 className="text-xl font-medium text-white mt-4">c) From Third-Party Sources</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Hospital information:</strong> if shared with us.</li>
                            <li><strong>Partner systems:</strong> e.g. EHR EMR integration.</li>
                            <li><strong>Public or regulatory databases:</strong> if needed for identity verification or health records.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">3. Purpose of Processing Legal Basis</h2>
                        <p>We process your data for the following purposes:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Providing the core service:</strong> enabling real-time diagnosis, transmitting data between ambulance and hospital, decision support, alerts.</li>
                            <li><strong>Medical clinical care:</strong> to help paramedics, remote physicians, and receiving hospitals make decisions.</li>
                            <li><strong>Emergency response:</strong> routing, ambulance dispatch, predictive routing, geolocation.</li>
                            <li><strong>Quality improvement analytics:</strong> aggregated, de-identified data to measure performance, improve algorithms, train models, detect trends.</li>
                            <li><strong>Security, fraud prevention, safety:</strong> detect misuse, ensure integrity, audit trails.</li>
                            <li><strong>Compliance legal obligations:</strong> regulatory reporting, responding to lawful requests, audits.</li>
                            <li><strong>User support:</strong> communications help desk, notifications, updates.</li>
                        </ul>
                        <p className="mt-4">
                            <strong>Legal basis India regionally may include:</strong> Consent explicit for health data processing Legal or regulatory obligation Performance of contract or service Legitimate interest for operational needs, where not overridden by rights.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">4. Disclosure Sharing of Information</h2>
                        <p>We do not sell your personal or health data. We may disclose information only as follows:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Hospitals Emergency Departments:</strong> to share patient data ahead of arrival for better preparedness.</li>
                            <li><strong>Paramedics physicians medical staff:</strong> as needed for care coordination.</li>
                            <li><strong>Service providers vendors:</strong> e.g. cloud hosting, analytics, telemedicine providers, under strict confidentiality agreements.</li>
                            <li><strong>Regulatory legal authorities:</strong> as required by law, court orders, audits.</li>
                            <li><strong>Aggregate de-identified data shared for research or public health:</strong> no personally identifying info.</li>
                            <li><strong>Business transfer:</strong> in case of merger, acquisition, or sale with notice to users.</li>
                        </ul>
                        <p>We will require all third parties to implement appropriate safeguards and use data only for allowed purposes.</p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">5. Data Security, Retention Fraud Prevention</h2>

                        <h3 className="text-xl font-medium text-white mt-4">a) Security Measures</h3>
                        <p>We implement industry-standard safeguards to protect your data:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Encryption in transit TLS and at rest</li>
                            <li>Access controls, role-based permissions</li>
                            <li>Audit logs and trail of access</li>
                            <li>Secure authentication multi-factor where possible</li>
                            <li>Regular vulnerability assessments and security reviews</li>
                            <li>Pseudonymization anonymization techniques where feasible</li>
                        </ul>

                        <h3 className="text-xl font-medium text-white mt-4">b) Retention Policy</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Health medical data:</strong> Retained for 5 years from the date of collection, unless longer retention is required by law or for clinical audit.</li>
                            <li><strong>Operational logs crash reports usage data:</strong> Retained for up to 5 years for troubleshooting and analytics, then anonymized.</li>
                            <li><strong>Backups:</strong> Automatically deleted or anonymized within 5 years.</li>
                            <li><strong>Legal exceptions:</strong> If a regulatory obligation requires longer storage, data may be retained as mandated, but only for that purpose.</li>
                        </ul>

                        <h3 className="text-xl font-medium text-white mt-4">c) Fraud Prevention</h3>
                        <p>We actively monitor, detect, and prevent fraudulent or unauthorized activities, including but not limited to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Identity verification:</strong> Strong authentication to ensure only authorized medical personnel and patients access data.</li>
                            <li><strong>Access monitoring:</strong> Role-based controls and real-time logging of user actions.</li>
                            <li><strong>Anomaly detection:</strong> Automated checks for unusual activity patterns e.g., unauthorized downloads, suspicious logins, data tampering.</li>
                            <li><strong>Reporting escalation:</strong> Any suspected fraud is immediately escalated to compliance teams and, where required, reported to law enforcement.</li>
                        </ul>
                        <p><strong>User responsibilities:</strong> Users are expected to maintain confidentiality of login credentials and report suspected misuse.</p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">6. User Rights Controls</h2>
                        <p>Depending on jurisdiction, you likely have rights including:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Access:</strong> request a copy of your personal data</li>
                            <li><strong>Correction rectification:</strong> fix inaccurate or incomplete data</li>
                            <li><strong>Erasure deletion:</strong> ask to delete, when not legally needed</li>
                            <li><strong>Restriction of processing:</strong> limit how your data is used</li>
                            <li><strong>Objection:</strong> object to processing in certain conditions</li>
                            <li><strong>Portability:</strong> request data in a structured, machine-readable format</li>
                            <li><strong>Withdraw consent:</strong> at any time for processing based solely on consent</li>
                            <li><strong>Lodge complaint:</strong> with relevant data protection authority</li>
                        </ul>
                        <p>We will respond to requests as required by applicable law, typically within a fixed time e.g. 30 days.</p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">7. Children Vulnerable Populations</h2>
                        <p>If users are minors below legal age or incapable, data must be processed with guardian consent, and we will take extra precautions. The App is not intended for use by children without adult supervision as this a emergency medical app.</p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">8. Cross-Border Transfers</h2>
                        <p>If data is transferred or stored outside your country e.g. in overseas cloud servers, we ensure appropriate safeguards such as:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Standard contractual clauses</li>
                            <li>Encryption</li>
                            <li>Other legal mechanisms under data protection law</li>
                        </ul>
                        <p>We will inform you which countries data may travel to.</p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">9. Cookies Similar Technologies for Web Portal</h2>
                        <p>If Ambanax has a web portal Use cookies, web beacons, local storage to track usage, preferences:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Types:</strong> essential cookies, analytics cookies, performance cookies</li>
                            <li>You may disable or manage cookies via browser settings but core app functions may be affected</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">10. Changes to Policy</h2>
                        <p>
                            We may update this Privacy Policy periodically. When we make material changes, we will notify you via email, in-app notice before changes go into effect.
                            The Effective date at top will be updated. Your continued use after changes signifies acceptance of the new Policy.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-white">11. Contact Information</h2>
                        <p>If you have questions, concerns, or requests regarding this Privacy Policy or your data, contact us:</p>
                        <p>
                            <strong>Founder Controller:</strong> Dr. Chandana Malakar<br />
                            <strong>Email:</strong> <a href="mailto:contact@ambanax.com" className="hover:text-primary transition-colors">contact@ambanax.com</a><br />
                            <strong>Phone support:</strong> 7099636948
                        </p>
                    </div>

                    <div className="border-t border-neutral-800 pt-8 mt-12 space-y-4 text-sm text-neutral-500">
                        <h2 className="text-lg font-semibold text-white mb-2">Customization Notes</h2>
                        <p>Suggestions exact retention periods for medical, usage, logs, backups is 5 years.</p>
                        <p>We may use your data for training specific ai models or other business use cases any sexuality and sexual desease related data is exception and will be used for medical purposes</p>
                        <p>The users will be told about any data breach though mail</p>
                        <p>If you use or video/audio, explicitly mention how it is processed, stored, and retained. Video and audio consultations recording data etc will be used only for medical purposes like consultation or legal purposes</p>
                    </div>
                </div>
            </Container>
        </section>
    )
}
