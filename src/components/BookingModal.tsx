"use client";

import { useState } from 'react';
import styles from './BookingModal.module.css';
import { useLanguage } from '@/context/LanguageContext';

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  type: 'BOOKING' | 'QUOTE';
  defaultDetails?: string;
};

export default function BookingModal({ isOpen, onClose, type, defaultDetails = "" }: BookingModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState(defaultDetails);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type,
          clientName: name,
          clientEmail: email,
          clientPhone: phone,
          details,
        }),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setName('');
          setEmail('');
          setPhone('');
          setDetails('');
          onClose();
        }, 3000);
      } else {
        alert("Une erreur s'est produite lors de l'envoi.");
      }
    } catch (error) {
      console.error(error);
      alert("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        
        {success ? (
          <div className={styles.successMessage}>
            <h2>{t('modal_success_title')}</h2>
            <p>{t('modal_success_p1')}</p>
            <p>{t('modal_success_p2')}</p>
          </div>
        ) : (
          <>
            <h2 className={styles.title}>
              {type === 'BOOKING' ? t('modal_booking_title') : t('modal_quote_title')}
            </h2>
            <p className={styles.subtitle}>
              {t('modal_subtitle')}
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">{t('modal_name')}</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Ex: John Doe"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">{t('modal_email')}</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Ex: john@example.com"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">{t('modal_phone')}</label>
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex: +221 77 123 45 67"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="details">{t('modal_details')}</label>
                <textarea
                  id="details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={4}
                  placeholder={type === 'BOOKING' ? "Dates souhaitées, suite choisie, demandes particulières..." : "Type d'événement, date, nombre d'invités..."}
                  className={styles.input}
                />
              </div>

              <button type="submit" disabled={loading} className={styles.submitBtn}>
                {loading ? t('modal_submitting') : t('modal_submit')}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
