import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import './Toast.css';

export default function Toast({ message }) {
  return (
    <div
      className={`toast-banner ${message ? 'is-visible' : ''}`}
      role="status"
      aria-live="polite"
    >
      {message && (
        <>
          <FontAwesomeIcon icon={faCircleCheck} className="toast-banner__icon" />
          <span>{message}</span>
        </>
      )}
    </div>
  );
}
