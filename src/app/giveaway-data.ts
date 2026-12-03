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
    {
      store: 'Funbox 三越站前店',
      storeUrl: 'https://line.me/R/ti/p/@631ovgxp',
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 21:00',
      items: [
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XJ2CTSKH1T4M927Y7G6QNW',
        },
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XHZ4AKFZCA8BJF5HJS9QHN',
        },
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
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 21:00',
      items: [
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8RQ6FFNWAS1NFHZXRCS2YCQ',
        },
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8RQ4AW90G2P5KYXESMZWZTR',
        },
      ],
    },
  ],
  新竹市: [
    {
      store: 'Funbox－新竹遠東',
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 21:00',
      items: [
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8RKD5FAVV29ZSA5M60A6RV3',
        },
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8RKA7CW232PC3K9NR482NEA',
        },
      ],
    },
  ],
  新竹縣: [],
  苗栗縣: [],
  台中市: [
    {
      store: 'Funbox－豐原太平洋',
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 21:00',
      items: [
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8V4D87ZQWD5ZJZKS9Z2YVFB',
        },
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8V4ABFM5N24CTH9G771B02M',
        },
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
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 20:30',
      items: [
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8X8D6QPKB649JXANEJZSBR8',
        },
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8X8GMJZDH0TRJHD2YB3B5H5',
        },
      ],
    },
    {
      store: 'Funbox 台中三越店',
      storeUrl: 'https://line.me/R/ti/p/@833rhkmr',
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 21:00',
      items: [
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8X9C0NR4W99C2TWQJ3D4GQA',
        },
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8X9FQYPPVA8C20X5X81A21B',
        },
      ],
    },
  ],
  彰化縣: [],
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
  嘉義市: [],
  台南市: [
    {
      store: 'Funbox－台南遠百',
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 21:00',
      items: [
        {
          name: 'CX-20 豪華改造組',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XFJY3KC54ME5Y4A0XKT7D3',
        },
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XFRRQ2TBWTCK2WMXFQ3VJC',
        },
      ],
    },
    {
      store: 'Funbox－台南三井',
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 20:30',
      items: [
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XFSH5A96DCT6XDJEB3ET7C',
        },
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XFMJVWDJV22FA8RAS1SSAY',
        },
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
      startTime: '抽選/購買時間：2026/12/04 11:00~2026/12/05 21:00',
      items: [
        {
          name: 'CX-20 豪華改造組C',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XEDWJWAH3SXWHVSQ9MV8SX',
        },
        {
          name: 'BX-54 凱旋極神 0-70LP',
          url: 'https://liff.line.me/1654883387-DxN9w07M/c/01M8XEGKJ2TJZ8S252FAMVQQH2',
        },
      ],
    },
  ],
  澎湖縣: [],
};
