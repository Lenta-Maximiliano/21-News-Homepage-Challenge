export default function NewArticle({title, text}){
  return(
    <article className="h-[140px] border-b-2 border-[hsl(233,8%,79%)] py-7 last:border-none lg:h-[160px] lg:py-4">
      <h2 className="cursor-pointer hover:text-[hsl(35,77%,62%)] text-[20px] mb-3 font-bold lg:text-[16px] xl:text-[20px]">{title}</h2>
      <p className="text-[15px]">{text}</p>
    </article>
  )
}