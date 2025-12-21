function LoginLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <div>
                    <h2>Login/signup page header</h2>
                    {children}
                </div>
            </body>
        </html>
    )
}

export default LoginLayout