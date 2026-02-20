import { AuroraText } from "../ui/aurora-text"


const Footer = () => {
  return (
    <div className="mt-20 flex flex-col items-center">
        <span className="mb-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">My Site</span>
        <h1 className="mb-8 text-center font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Explore && <AuroraText>Say Hello</AuroraText> 
        </h1>
    </div>
  )
}

export default Footer