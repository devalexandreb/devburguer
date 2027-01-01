export type Category = 'burgers' | 'bebidas';

export interface MenuItem {
  id: string;
  category: Category;
  name: string;
  price: number;
  image: string;
  badge?: string;
  description: string;
}

/**
 * Número de EXEMPLO (fictício). Troque pelo WhatsApp real da loja,
 * com DDI + DDD, só números, para ativar o envio do pedido.
 */
export const WHATSAPP_LOJA = '5516999999999';

export const OPEN_HOUR = 18;
export const CLOSE_HOUR = 22;

export const MENU: MenuItem[] = [
  {
    id: 'smash',
    category: 'burgers',
    name: 'Hambúrguer Smash',
    price: 18.9,
    image: '/assets/hamb-1.png',
    badge: 'Mais pedido',
    description:
      'Cheese burger duplo: pão levinho de fermentação natural da Trigou, burger 160g, queijo prato e maionese da casa.',
  },
  {
    id: 'duplo',
    category: 'burgers',
    name: 'Hambúrguer Duplo',
    price: 32.9,
    image: '/assets/hamb-2.png',
    description:
      'Dois blends prensados na chapa, queijo prato em dobro e maionese da casa no pão de fermentação natural.',
  },
  {
    id: 'salad',
    category: 'burgers',
    name: 'Hambúrguer Salad',
    price: 35.9,
    image: '/assets/hamb-3.png',
    description:
      'Burger 160g com alface, tomate e cebola roxa fresquinhos, queijo prato e maionese da casa.',
  },
  {
    id: 'casa',
    category: 'burgers',
    name: 'Hambúrguer da Casa',
    price: 30,
    image: '/assets/hamb-4.png',
    badge: 'Receita da casa',
    description:
      'O clássico da Burger House: burger 160g, queijo prato derretido e o molho especial da casa.',
  },
  {
    id: 'bacon',
    category: 'burgers',
    name: 'Hambúrguer Bacon',
    price: 30,
    image: '/assets/hamb-5.png',
    badge: 'Favorito',
    description:
      'Burger 160g, bacon crocante, queijo prato e maionese da casa no pão de fermentação natural.',
  },
  {
    id: 'churrasco',
    category: 'burgers',
    name: 'Hambúrguer Churrasco',
    price: 35,
    image: '/assets/hamb-6.png',
    description:
      'Burger 160g com molho barbecue, cebola caramelizada e queijo prato. Sabor de churrasco em cada mordida.',
  },
  {
    id: 'triplo',
    category: 'burgers',
    name: 'Hambúrguer Triplo',
    price: 40,
    image: '/assets/hamb-7.png',
    badge: 'Pra fome grande',
    description:
      'Cheese burger triplo: três blends na chapa, queijo prato entre cada camada e maionese da casa.',
  },
  {
    id: 'tudo',
    category: 'burgers',
    name: 'Hambúrguer Tudo',
    price: 45,
    image: '/assets/hamb-8.png',
    badge: 'Completo',
    description:
      'O completão: burger triplo com bacon, salada, queijo prato e maionese da casa. Sem miséria.',
  },
  {
    id: 'coca',
    category: 'bebidas',
    name: 'Coca Lata',
    price: 6,
    image: '/assets/refri-1.png',
    description: 'Coca-Cola lata 350ml, bem gelada.',
  },
  {
    id: 'guarana',
    category: 'bebidas',
    name: 'Guaraná Lata',
    price: 6,
    image: '/assets/refri-2.png',
    description: 'Guaraná lata 350ml, bem gelado.',
  },
];

export const formatPrice = (value: number): string =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
