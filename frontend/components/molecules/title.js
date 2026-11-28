import Square from './square'
import styles from 'styles/title.module.css'

export default function Title({ digit, msg }) {
  return (
    <div className={styles.container}>
      <Square digit={digit} className={styles.item} />
      <h3
        style={{
          marginLeft: '14px',
          marginTop: '3px',
          //   fontSize: '15px',
        }}
      >
        {msg}
      </h3>
    </div>
  )
}
