# Solución al Desafío "News homepage"

Esta es una solución para el desafío [News homepage](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl). Los desafíos de Frontend Mentor te ayudan a mejorar tus habilidades de desarrollo web mediante proyectos realistas.

## Tabla de Contenidos
- [Descripción General](#descripción-general)
  - [Enlaces](#enlaces)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Características](#características)
- [Aprendizajes](#aprendizajes)
- [Autor](#autor)
- [¿Cómo Ejecutar Localmente?](#como-ejecutar-localmente)

---

## Descripción General
Proyecto realizado como desafío de Frontend Mentor. Es una landing page responsive construida con React y TailwindCSS, replicando el diseño provisto por la plataforma.

### Enlaces
- **URL del Sitio en Vivo**: [Ver sitio aquí](https://21-news-homepage.netlify.app/)

---

## Tecnologías Utilizadas
- React (con Vite)
- TailwindCSS
- Modularización de componentes
- Flujo de trabajo basado en **Mobile First**
- React Hooks `useState`
- Deploy en Netlify

---

## Características
- Diseño completamente responsive para dispositivos móviles y escritorio.
- Componentes React modulares (Header, NavBar, ModalNavBar, ArticlesContainer, Article, MainArticle, NewContainer, NewArticle, Footer) 
- Estilos aplicados con TailwindCSS.
- Menú de navegación responsive con modal.

---

## Aprendizajes
En este proyecto, reforcé los siguientes conceptos:
- **Componentización en React**: Dividir la interfaz en componentes pequeños y reutilizables (por ejemplo, Header, NavBar, ModalNavBar, ArticlesContainer, Article, MainArticle, NewContainer, NewArticle, Footer).
- **Flujo de trabajo con Git**: Gestionar ramas (por ejemplo, `dev` y `main`) y realizar commits estructurados.
- **Uso de Tailwind CSS**: Estilizar componentes de forma eficiente con clases utilitarias, personalizar colores y tipografía, y mantener un diseño responsivo sin necesidad de escribir CSS adicional.

### Ejemplo de Código
Aquí tienes un ejemplo de cómo modularicé un componente en React:

```jsx

import NewArticle from "./NewArticle";

export default function NewContainer(){
  return(
    <aside className="bg-[hsl(240,100%,5%)] text-[hsl(36,100%,99%)] py-[28px] px-[20px]">
      <h1 className="text-[hsl(35,77%,62%)] text-4xl font-bold">New</h1>
      <NewArticle 
        title='Hydrogen VS Electric Cars'
        text='Will hydrogen-fueled cars ever catch up to EVs?'
      />
      <NewArticle  
        title='The Downsides of AI Artistry'
        text='What are the possible adverse effects of on-demand AI image generation?'
      />
      <NewArticle 
        title='Is VC Funding Drying Up?'
        text='Private funding by VC firms is down 50% YOY. We take a look at what that means.'
      />
    </aside>
  )
}

  
```

# Autor
- **Perfil en Frontend Mentor**: [Lenta, Maximiliano Carlos](https://www.frontendmentor.io/profile/Lenta-Maximiliano)
- **Perfil en GitHub**: [Lenta-Maximiliano](https://github.com/Lenta-Maximiliano)
- **LinkedIn**: [Lenta, Maximiliano Carlos](https://linkedin.com/in/Lenta-Maximiliano)

## Como Ejecutar Localmente

1. **Clona este repositorio:**
   ```bash
   git clone https://github.com/Lenta-Maximiliano/21-News-Homepage-Challenge.git

2. **Navega a la carpeta del proyecto:**
    ```bash
    cd 21-News-Homepage-Challenge

3. **Instala las dependencias:**
    ```bash
    npm install

4. **Inicia el servidor de desarrollo:**
    ```bash
    npm run dev