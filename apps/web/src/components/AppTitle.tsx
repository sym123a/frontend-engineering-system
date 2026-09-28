type AppTitleProps = {
    subTitle?: string;
};

export function AppTitle({ subTitle }: AppTitleProps) {
    return (
        <section>
            <h1>frontend-engineering-system</h1>
            {subTitle ? <p>{subTitle}</p> : null}
        </section>
    );
}
