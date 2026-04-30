import styles from './ConfirmModal.module.css'

export default function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <button className="btn btn-ghost" onClick={onCancel}>
            Keep Playing
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Yes, Quit
          </button>
        </div>
      </div>
    </div>
  )
}
