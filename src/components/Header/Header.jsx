import NavBar from "./NavBar";

export default function Header (){
  return(
    <header className="flex place-content-between items-center mb-8">
      <img src='./assets/images/logo.svg' alt='logo'/>
      <NavBar />
    </header>
  )
}