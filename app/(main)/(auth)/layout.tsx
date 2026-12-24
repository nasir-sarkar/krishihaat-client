const PHOTO = "https://images.unsplash.com/photo-1629398781739-9caec1eb9409?auto=format&fit=crop&w=1100&q=75"

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="container-page grid items-start gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
            <figure className="sticky top-24 hidden lg:block">
                <img src={PHOTO} alt="A basket of freshly picked tomatoes" className="h-[620px] w-full rounded-lg object-cover" />
                <figcaption className="mt-3 text-muted-foreground">
                    Picked after you order, not weeks before.
                </figcaption>
            </figure>
            <div className="mx-auto w-full max-w-lg">{children}</div>
        </div>
    )
}

export default AuthLayout
