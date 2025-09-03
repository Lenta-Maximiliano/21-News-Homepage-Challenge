
export default function Article({img, number, title, text}){

  return(
    <article className="flex h-[162px] md:w-[343px] md:flex-grow">
      <div className="w-[100px] flex-none">
        <img src={img} alt="" />
      </div>
      <div className="pl-6">
        <p className="text-[hsl(5,85%,63%)] text-3xl mb-[12px] font-bold">{number}</p>
        <h2 className="font-bold mb-[12px] hover:text-[hsl(35,77%,62%)] cursor-pointer">{title}</h2>
        <p className="text-[hsl(233,8%,79%)]">{text}</p>
      </div>
    </article>
  )
}

  