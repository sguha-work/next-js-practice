function SignupLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <div>
                    <h2>Signup page header</h2>
                    {children}
                </div>
            </body>
        </html>
    )
}

export default SignupLayout