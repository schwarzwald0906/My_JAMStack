import styles from 'styles/social.module.css'
import utilStyles from 'styles/utils.module.css'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faInstagram,
  faYoutube,
  faLine,
} from '@fortawesome/free-brands-svg-icons'

export default function Social({ iconSize = 'initial' }) {
  return (
    <div className={utilStyles.center}>
      <ul className={styles.list}>
        <li>
          <a
            href="https://www.instagram.com/gyo_fluxus/?hl=ja"
            aria-label="Instagram"
          >
            <FontAwesomeIcon icon={faInstagram} className={styles.item} />
          </a>
        </li>
        <li>
          <a
            href="https://www.youtube.com/channel/UCgu-GRLA8aAkEirFmV-w8yA"
            aria-label="YouTube"
          >
            <FontAwesomeIcon icon={faYoutube} className={styles.item} />
          </a>
        </li>
        <li>
          <a href="https://line.me/ti/p/SSyesj0DOk" aria-label="LINE">
            <FontAwesomeIcon icon={faLine} className={styles.item} />
          </a>
        </li>
      </ul>
    </div>
  )
}
