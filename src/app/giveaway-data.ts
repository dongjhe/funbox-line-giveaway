export interface GiveawayItem {
  name: string;
  url: string;
}

export interface StoreGiveaway {
  store: string;
  storeUrl?: string;
  startTime?: string;
  items: GiveawayItem[];
}

export interface Region {
  name: string;
}

export const REGIONS: Region[] = [
  { name: '全部' },
  { name: '台北市' },
  { name: '新北市' },
  { name: '宜蘭縣' },
  { name: '桃園市' },
  { name: '新竹市' },
  { name: '新竹縣' },
  { name: '苗栗縣' },
  { name: '台中市' },
  { name: '彰化縣' },
  { name: '雲林縣' },
  { name: '嘉義市' },
  { name: '台南市' },
  { name: '高雄市' },
  { name: '屏東縣' },
  { name: '花蓮縣' },
  { name: '台東縣' },
  { name: '澎湖縣' },
];

export const GIVEAWAYS: Record<string, StoreGiveaway[]> = {
  台北市: [
    {
      store: 'Funbox－潤泰南港車站店',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/NW6xL1K' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/nMPeR0d' },
      ],
    },
    {
      store: 'Funbox－台北忠孝遠東SOGO',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/QmiRlTg' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/X0tq40y' },
      ],
    },
    {
      store: 'Funbox Toys－大葉高島屋店',
      startTime:
        '抽選開放：2026/12/04 11:00；購買資格券有效期間：2026/12/04 11:00～22:00、2026/12/05 11:00～21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/66Uk4NPj' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/QCnSiQa' },
      ],
    },
  ],
  新北市: [
    {
      store: 'Funbox－汐科遠雄',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/ZaZ7S4H' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/tMu3Vs6' },
      ],
    },
  ],
  宜蘭縣: [
    {
      store: 'Funbox－新月廣場',
      startTime:
        '抽選開放：2026/12/04 11:00；購買資格券有效期間：2026/12/04 11:00～22:00、2026/12/05 11:00～21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/vRaRohUS' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/YOu8gvO' },
      ],
    },
  ],
  桃園市: [
    {
      store: 'Funbox－桃園站前',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/U2TNZl2' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/8prz5TE' },
      ],
    },
  ],
  新竹市: [
    {
      store: 'Funbox－新竹遠東',
      startTime: '抽選/購買日期：2026/12/04～2026/12/05；櫃台結帳時間：每日 11:00～21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/8bMUbY0' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/paI6XQ9' },
      ],
    },
  ],
  新竹縣: [
  ],
  苗栗縣: [
  ],
  台中市: [
    {
      store: 'Funbox－豐原太平洋',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神', url: 'https://lin.ee/QPe5zoF' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/n7WDsWs' },
      ],
    },
    {
      store: 'Funbox－廣三SOGO',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/yCJKjkeR' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/yasbNxT' },
      ],
    },
    {
      store: 'Funbox－台中港三井',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 20:30',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/Y49M9pQ' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/9fohUlZ' },
      ],
    },
  ],
  彰化縣: [
  ],
  雲林縣: [
    {
      store: '來玩聚－斗六家樂福',
      startTime: '抽選時間：2026/12/04 10:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/T1w7Oqw' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/R4Ciuom' },
      ],
    },
  ],
  嘉義市: [
  ],
  台南市: [
    {
      store: 'Funbox－台南遠百',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/QA9KITw' },
        { name: 'CX-20 豪華改造組', url: 'https://lin.ee/993Uxru' },
      ],
    },
    {
      store: 'Funbox－台南三井',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 20:30',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/YguEzzl' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/7cgUKhC' },
      ],
    },
    {
      store: '來玩聚－台南新仁家樂福',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 20:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/R0FwYU6' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/nBA7w3W' },
      ],
    },
  ],
  高雄市: [
    {
      store: 'Funbox－高雄大立',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 20:30',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/pXq29iO' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/zPduZK4' },
      ],
    },
  ],
  屏東縣: [
    {
      store: '來玩聚－新屏家樂福',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 20:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/S3HfB31' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/Yf6OnpX' },
      ],
    },
  ],
  花蓮縣: [
    {
      store: 'Funbox－花蓮遠東',
      startTime: '抽選開始時間：2026/12/04 11:00',
      items: [
        { name: 'BX-54 凱旋極神', url: 'https://lin.ee/TLfwFg0' },
        { name: 'CX-20 豪華改造組', url: 'https://lin.ee/Z6BIuBW' },
      ],
    },
  ],
  台東縣: [
    {
      store: 'Funbox－台東秀泰',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/pvHeH3E' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/XKdDbYp' },
      ],
    },
  ],
  澎湖縣: [
  ],
};
