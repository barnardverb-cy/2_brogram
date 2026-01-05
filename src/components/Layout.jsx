export default function Layout(props) {

    const { children } = props

    const header = (
        <header>
            <h1 className="text-gradient">The Brogram</h1>
            <p><strong>30 days workout program</strong></p>
        </header>
    )

    const footer = (
        <footer>
            <p>Built by <a target="_blank" href="/">Cy Verbo.</a></p>
            <nav>
                <a target="_blank" href="https://github.com/barnardverb-cy"><i className="fa-brands fa-github"></i></a>
                <a target="_blank" href="https://www.linkedin.com/in/cy-bernadine-verbo-6a130034b/"><i className="fa-brands fa-square-linkedin"></i></a>
            </nav>
        </footer>
    )

    return (
        <>
            {header}
            {children}
            {footer}
        </>
    )
}