import React from 'react';
import styles from './ConfirmModal.module.css';

export default function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <p>{message}</p>
        <div className={styles.actions}>
          <button onClick={onConfirm}>כן</button>
          <button onClick={onCancel}>ביטול</button>
        </div>
      </div>
    </div>
  );
};
