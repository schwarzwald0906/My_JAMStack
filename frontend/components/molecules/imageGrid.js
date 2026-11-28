import Image from 'next/image'
import styles from 'styles/imageGrid.module.css'

export default function ImageGrid() {
  return (
    <div className={'showOnlyDesktop'}>
      <div className={styles.imageRow}>
        <Image
          src="/images/topPage/customer1.jpg"
          alt="お客様の声（手書きの感想ボードを持ったお客様と院長）1"
          width={300}
          height={300}
          className={styles.image}
        />
        <Image
          src="/images/topPage/customer2.jpg"
          alt="お客様の声（手書きの感想ボードを持ったお客様と院長）2"
          width={300}
          height={300}
          className={styles.image}
        />
        <Image
          src="/images/topPage/customer3.jpg"
          alt="お客様の声（手書きの感想ボードを持ったお客様と院長）3"
          width={300}
          height={300}
          className={styles.image}
        />
        <Image
          src="/images/topPage/customer4.jpg"
          alt="お客様の声（手書きの感想ボードを持ったお客様と院長）4"
          width={300}
          height={300}
          className={styles.image}
        />
      </div>
    </div>
  )
}
