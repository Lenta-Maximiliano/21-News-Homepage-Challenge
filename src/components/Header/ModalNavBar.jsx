export default function ModalNavBar({ onClose }){

  return(
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 z-50">
      <div className="absolute top-0 right-0 w-[256px] h-full border border-white p-[27px] bg-white">
        <div className="flex justify-end">
          <img 
            className="cursor-pointer" 
            src="./assets/images/icon-menu-close.svg" 
            alt="icon menu" 
            onClick={onClose}  
          />
        </div>
        
        <ul className="text-black text-lg h-[210px] mt-[90px] flex flex-col justify-between">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">New</a>
          </li>
          <li>
            <a href="#">Popular</a>
          </li>
          <li>
            <a href="#">Trending</a>
          </li>
          <li>
            <a href="#">Categories</a>
          </li>
        </ul>
      </div>
    </div>
  )
}