import { useState, type FormEvent } from 'react';
import {
  CLOSE_HOUR,
  MENU,
  OPEN_HOUR,
  WHATSAPP_LOJA,
  formatPrice,
} from '../data/menu';

export interface CartEntry {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  entries: CartEntry[];
  total: number;
  onClose: () => void;
  onChangeQuantity: (id: string, quantity: number) => void;
  onNotice: (message: string) => void;
}

export default function CartDrawer({
  open,
  entries,
  total,
  onClose,
  onChangeQuantity,
  onNotice,
}: CartDrawerProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('Pix');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameInvalid = submitted && name.trim() === '';
  const addressInvalid = submitted && address.trim() === '';

  function handleCheckout(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (entries.length === 0) return;
    if (name.trim() === '' || address.trim() === '') {
      onNotice('Preencha nome e endereço pra finalizar');
      return;
    }

    const hour = new Date().getHours();
    const isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;
    const lines = ['*Novo pedido — Burger House* 🍔', ''];
    entries.forEach((entry) => {
      lines.push(
        `${entry.quantity}x ${entry.name} — ${formatPrice(entry.price * entry.quantity)}`,
      );
    });
    lines.push('', `*Total: ${formatPrice(total)}*`);
    lines.push(`Pagamento: ${payment}`);
    lines.push('', `Nome: ${name.trim()}`);
    lines.push(`Endereço: ${address.trim()}`);
    if (notes.trim() !== '') lines.push(`Observação: ${notes.trim()}`);
    if (!isOpen) lines.push('', '(Pedido enviado fora do horário — 18h às 22h)');

    if (WHATSAPP_LOJA === '5516999999999') {
      onNotice(
        'Prévia: troque o número de exemplo pelo WhatsApp da loja para ativar o envio',
      );
      return;
    }

    const url = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <div
        className={`overlay${open ? ' on' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`drawer${open ? ' on' : ''}`}
        aria-label="Sacola de pedidos"
        aria-hidden={!open}
      >
        <div className="drawer-head">
          <h3 className="bebas">
            Sua <em>sacola</em>
          </h3>
          <button type="button" className="close" onClick={onClose} aria-label="Fechar sacola">
            ✕
          </button>
        </div>

        <div className="drawer-body"><div className="drawer-items">
          {entries.length === 0 ? (
            <div className="cart-empty">
              <b>Sacola vazia 🍔</b>
              Que tal um Hambúrguer Smash pra começar? É o mais pedido da casa.
            </div>
          ) : (
            <>
              {entries.map((entry) => (
                <div key={entry.id} className="cart-item">
                  <img
                    src={MENU.find((item) => item.id === entry.id)?.image}
                    alt=""
                  />
                  <div className="meta">
                    <b>{entry.name}</b>
                    <span>{formatPrice(entry.price * entry.quantity)}</span>
                  </div>
                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(entry.id, entry.quantity - 1)}
                      aria-label={`Diminuir ${entry.name}`}
                    >
                      −
                    </button>
                    <b>{entry.quantity}</b>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(entry.id, entry.quantity + 1)}
                      aria-label={`Aumentar ${entry.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}

          </div>
          {entries.length > 0 && (
            <form className="checkout-form" onSubmit={handleCheckout} noValidate>
              <div className={`field${nameInvalid ? ' invalid' : ''}`}>
                <label htmlFor="customerName">Seu nome</label>
                <input
                  id="customerName"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Como a gente te chama?"
                  autoComplete="name"
                />
                <span className="field-error">Digite seu nome.</span>
              </div>
              <div className={`field${addressInvalid ? ' invalid' : ''}`}>
                <label htmlFor="customerAddress">Endereço de entrega</label>
                <input
                  id="customerAddress"
                  type="text"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Rua, número, bairro e complemento"
                  autoComplete="street-address"
                />
                <span className="field-error">
                  Digite seu endereço completo para a entrega.
                </span>
              </div>
              <div className="field">
                <label htmlFor="payment">Forma de pagamento</label>
                <select
                  id="payment"
                  value={payment}
                  onChange={(event) => setPayment(event.target.value)}
                >
                  <option>Pix</option>
                  <option>Cartão na entrega</option>
                  <option>Dinheiro</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="notes">
                  Observação <small>(opcional)</small>
                </label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Ex.: sem cebola, ponto da carne, troco para…"
                  rows={3}
                />
              </div>

              <div className="totals">
                <div className="grand">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <p className="fee-note">
                Taxa de entrega combinada na conversa do WhatsApp.
              </p>
              <button type="submit" className="whatsapp-button">
                Fechar pedido pelo WhatsApp
              </button>
              <p className="preview-note">
                Prévia: troque WHATSAPP_LOJA pelo número da loja para ativar.
              </p>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}
