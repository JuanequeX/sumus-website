import Image from 'next/image'
import sumusImage from "@/assets/images/sumus.png"

const Home = () => (
  <>
    <div className='container'>
      <a href="https://www.instagram.com/sumus.mx/" target="_blank" rel="noreferrer">
        <Image
            src={sumusImage}
            width={550}
            height={550}
            alt="sumus"
          />
      </a>
    </div>
  </>
)

export default Home
