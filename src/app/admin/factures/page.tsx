"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";
import Link from "next/link";

type Client = {
  id: string;
  name: string;
  email: string | null;
};

type Invoice = {
  id: string;
  invoiceNumber: string;
  amount: number;
  description: string;
  status: string;
  date: string;
  client: Client;
};

type Booking = {
  id: string;
  type: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string | null;
  details: string;
  status: string;
  createdAt: string;
};

export default function AdminFactures() {
  const [activeTab, setActiveTab] = useState<'INVOICES' | 'BOOKINGS'>('INVOICES');
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [newClient, setNewClient] = useState(false);
  const [clientId, setClientId] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [invRes, cliRes, bookRes] = await Promise.all([
        fetch("/api/factures"),
        fetch("/api/clients"),
        fetch("/api/bookings")
      ]);
      if (invRes.ok) setInvoices(await invRes.json());
      if (cliRes.ok) setClients(await cliRes.json());
      if (bookRes.ok) setBookings(await bookRes.json());
    } catch (error) {
      console.error("Erreur de chargement", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = {
      clientId: newClient ? null : clientId,
      clientName: newClient ? clientName : null,
      clientEmail: newClient ? clientEmail : null,
      amount,
      description
    };

    try {
      const res = await fetch("/api/factures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        setShowForm(false);
        // Reset form
        setClientId("");
        setClientName("");
        setClientEmail("");
        setAmount("");
        setDescription("");
        setNewClient(false);
        // Refresh data
        fetchData();
      } else {
        alert("Erreur lors de la création de la facture");
      }
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la création");
    }
  };

  const generatePDF = (invoice: Invoice) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Facture ${invoice.invoiceNumber}</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; }
            .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #B89D73; padding-bottom: 20px; }
            h1 { color: #04111D; letter-spacing: 2px; }
            .details { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .client-info { background: #f9f9f9; padding: 20px; border-radius: 5px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
            th, td { padding: 15px; border-bottom: 1px solid #ddd; text-align: left; }
            th { background-color: #04111D; color: white; }
            .total { font-size: 1.5em; font-weight: bold; text-align: right; color: #B89D73; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>NAOMI BEACH VILLA</h1>
            <p>Saly, Sénégal | contact@naomibeach.com</p>
          </div>
          <div class="details">
            <div>
              <h2>FACTURE ${invoice.invoiceNumber}</h2>
              <p>Date: ${new Date(invoice.date).toLocaleDateString('fr-FR')}</p>
              <p>Statut: ${invoice.status}</p>
            </div>
            <div class="client-info">
              <h3>Facturé à :</h3>
              <p><strong>${invoice.client.name}</strong></p>
              <p>${invoice.client.email || 'Email non fourni'}</p>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th style="text-align: right">Montant</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${invoice.description}</td>
                <td style="text-align: right">${invoice.amount.toFixed(2)} €</td>
              </tr>
            </tbody>
          </table>
          <div class="total">
            Total à payer : ${invoice.amount.toFixed(2)} €
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div className={styles.adminPage}>
      <header className={styles.header}>
        <h1>Administration Naomi Beach</h1>
        <Link href="/" className={styles.backLink}>Retour au site</Link>
      </header>

      <main className={styles.main}>
        {/* Tabs to switch between Invoices and Bookings */}
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'INVOICES' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('INVOICES')}
          >
            Factures
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'BOOKINGS' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('BOOKINGS')}
          >
            Réservations & Devis ({bookings.length})
          </button>
        </div>

        {activeTab === 'INVOICES' ? (
          <>
            <div className={styles.toolbar}>
              <button 
                className={styles.btnPrimary}
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? "Fermer" : "+ Nouvelle Facture"}
              </button>
            </div>

            {showForm && (
              <div className={styles.formContainer}>
                <h2>Créer une nouvelle facture</h2>
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formGroup}>
                    <label>Client</label>
                    <div className={styles.clientToggle}>
                      <label>
                        <input 
                          type="radio" 
                          checked={!newClient} 
                          onChange={() => setNewClient(false)} 
                        /> Client existant
                      </label>
                      <label>
                        <input 
                          type="radio" 
                          checked={newClient} 
                          onChange={() => setNewClient(true)} 
                        /> Nouveau client
                      </label>
                    </div>
                    
                    {!newClient ? (
                      <select 
                        value={clientId} 
                        onChange={e => setClientId(e.target.value)}
                        required
                        className={styles.input}
                      >
                        <option value="">Sélectionner un client</option>
                        {clients.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    ) : (
                      <div className={styles.newClientFields}>
                        <input 
                          type="text" 
                          placeholder="Nom du client" 
                          value={clientName} 
                          onChange={e => setClientName(e.target.value)}
                          required
                          className={styles.input}
                        />
                        <input 
                          type="email" 
                          placeholder="Email du client" 
                          value={clientEmail} 
                          onChange={e => setClientEmail(e.target.value)}
                          className={styles.input}
                        />
                      </div>
                    )}
                  </div>

                  <div className={styles.formGroup}>
                    <label>Montant (€)</label>
                    <input 
                      type="number" 
                      step="0.01" 
                      value={amount} 
                      onChange={e => setAmount(e.target.value)}
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Description</label>
                    <textarea 
                      value={description} 
                      onChange={e => setDescription(e.target.value)}
                      required
                      rows={3}
                      className={styles.input}
                      placeholder="Ex: Séjour 3 nuits Suite Océan"
                    />
                  </div>

                  <button type="submit" className={styles.btnSubmit}>Enregistrer la facture</button>
                </form>
              </div>
            )}

            <div className={styles.tableContainer}>
              {loading ? (
                <p className={styles.loadingText}>Chargement...</p>
              ) : invoices.length === 0 ? (
                <p className={styles.loadingText}>Aucune facture trouvée.</p>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Numéro</th>
                      <th>Date</th>
                      <th>Client</th>
                      <th>Description</th>
                      <th>Montant</th>
                      <th>Statut</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map(inv => (
                      <tr key={inv.id}>
                        <td><strong>{inv.invoiceNumber}</strong></td>
                        <td>{new Date(inv.date).toLocaleDateString('fr-FR')}</td>
                        <td>{inv.client.name}</td>
                        <td>{inv.description}</td>
                        <td>{inv.amount.toFixed(2)} €</td>
                        <td>
                          <span className={`${styles.badge} ${styles[inv.status.toLowerCase()]}`}>
                            {inv.status}
                          </span>
                        </td>
                        <td>
                          <button 
                            className={styles.btnAction}
                            onClick={() => generatePDF(inv)}
                          >
                            PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        ) : (
          <div className={styles.tableContainer}>
            {loading ? (
              <p className={styles.loadingText}>Chargement...</p>
            ) : bookings.length === 0 ? (
              <p className={styles.loadingText}>Aucune demande reçue.</p>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Téléphone</th>
                    <th>Détails</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(book => (
                    <tr key={book.id}>
                      <td>
                        <span className={`${styles.badge} ${book.type === 'BOOKING' ? styles.paid : styles.pending}`}>
                          {book.type === 'BOOKING' ? 'Réservation' : 'Devis'}
                        </span>
                      </td>
                      <td>{new Date(book.createdAt).toLocaleDateString('fr-FR')}</td>
                      <td><strong>{book.clientName}</strong></td>
                      <td>{book.clientEmail}</td>
                      <td>{book.clientPhone || '-'}</td>
                      <td>{book.details}</td>
                      <td>
                        <span className={`${styles.badge} ${styles.pending}`}>
                          {book.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
