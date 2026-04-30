import { useLang } from '../i18n/LangContext.jsx'
import styles from './ConfirmModal.module.css'

export default function ConfirmModal({ message, onConfirm, onCancel }) {
  const { t } = useLang()

  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <button className="btn btn-ghost"  onClick={onCancel}>{t('confirm.keepPlaying')}</button>
          <button className="btn btn-danger" onClick={onConfirm}>{t('confirm.quit')}</button>
        </div>
      </div>
    </div>
  )
}
