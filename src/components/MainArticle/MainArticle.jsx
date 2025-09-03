export default function MainArticle(){
  return(
    <section className="mb-12">
      <picture>
        <source media="(max-width:640px)" srcSet="./assets/images/image-web-3-mobile.jpg"/>
        <source media="(min-width:641px)" srcSet="./assets/images/image-web-3-desktop.jpg"/>
        <img src="./assets/images/image-web-3-mobile.jpg" alt="articulo principal imagen"/>
      </picture>

      <div className="sm:flex">
        <div className="flex-1 py-6">
          <h2 className="text-[40px] font-bold sm:text-[58px] leading-none">The Bright Future of Web 3.0?</h2>
        </div>

        <div className="flex-1 pt-9">
          <p className="text-[13px] mb-5 sm:text-[15px] sm:pl-[10px]">
            We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?
          </p>
        <button className="bg-[hsl(5,85%,63%)] w-[185px] h-[48px] uppercase text-[hsl(36,100%,99%)] hover:bg-[hsl(240,100%,5%)] cursor-pointer sm:ml-[10px]">Read more</button>
        </div>
      </div>
    </section>
  )
}

  

  

  