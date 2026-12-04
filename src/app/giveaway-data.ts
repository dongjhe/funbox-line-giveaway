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
    {
      store: 'Funbox－新光三越站前店',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/qv5rcVN' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/oS8XeoS' },
      ],
    },
    {
      store: 'Funbox－天母SOGO',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/9wf803S' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/TnLGMiuM' },
      ],
    },
    {
      store: 'Funbox－信義新天地A8館',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/XEnB0Qw' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/Xmp01QK' },
      ],
    },
    {
      store: 'Funbox－天母三越',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/WVaIV4v' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/NTblQaS' },
      ],
    },
    {
      store: 'Funbox－遠百信義A13',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/wu7LovDT' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/Sl9AxvH' },
      ],
    },
    {
      store: 'Funbox－台北大巨蛋',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/xN5k7AQ' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/qTrOxzd9' },
      ],
    },
    {
      store: 'Funbox－美麗華',
      startTime: '抽選開始：2026/12/04 11:01（截止時間待公告）',
      items: [
        { name: 'BX-54 凱旋極神', url: 'https://lin.ee/ZrgfmrJ' },
        { name: 'CX-20 鳳凰原力', url: 'https://lin.ee/qq2x0l8' },
      ],
    },
    {
      store: 'Funbox－三越南西',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/5g15oDv' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/WzKJSaE' },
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
    {
      store: 'Funbox－板橋遠百中山店',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/71lyBUp' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/vGBAFG6' },
      ],
    },
    {
      store: 'Funbox－中和環球',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/YNZarhZ' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/UvK10mZ' },
      ],
    },
    {
      store: 'Funbox&Sanrio－板橋大遠百',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/SFPfO7w' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/SVNMeQ0' },
      ],
    },
    {
      store: 'Funbox－淡水禮萊廣場店',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00（閉店前一小時截止）',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/OFtybX3' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/voHxeF0' },
      ],
    },
    {
      store: 'Funbox－宏匯廣場',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/X8eUkDl' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/ox5YlZT' },
      ],
    },
    {
      store: 'Funbox－新店裕隆城',
      startTime:
        '抽選開放：2026/12/04 11:00；購買資格券有效期間：2026/12/04 11:00～22:00、2026/12/05 11:00～21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/uBNp2h0' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/p8LHFlu' },
      ],
    },
    {
      store: 'Funbox－比漾廣場',
      startTime: '抽選/購買時間：2026/12/04 開店～2026/12/05 21:00前',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/NdILaUc' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/PXjebzg' },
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
      store: 'Funbox－桃園環球A8',
      storeUrl: 'https://line.me/R/ti/p/@lae4656h',
      startTime:
        '抽選時間：2026/12/04 11:00～2026/12/05 21:00；購買資格：12/4、12/5 每日 11:00～21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/Yz42rHb' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/zkZbjcR' },
      ],
    },
    {
      store: 'Funbox－台茂購物中心',
      storeUrl: 'https://line.me/R/ti/p/@504tdsbb',
      startTime: '抽選期間：2026/12/04 11:00～2026/12/05 21:30；開抽即開賣，請於門市營業時間兌換',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/6HO7Del' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/qke1C8o' },
      ],
    },
    {
      store: 'Funbox－桃園站前',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/U2TNZl2' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/8prz5TE' },
      ],
    },
    {
      store: 'Funbox－桃園環球A19',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/Ud543uJ' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/Saz4e3O' },
      ],
    },
    {
      store: 'Funbox－桃園遠東',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/U1FhUR2' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/v8kqNsh' },
      ],
    },
    {
      store: 'Funbox－中壢SOGO',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/8qQfyoK' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/TLqnq3V' },
      ],
    },
    {
      store: 'Funbox－中壢大江',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/TEgQCY7' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/WsJ3CTu' },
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
    {
      store: 'Funbox－新竹遠雄湳雅',
      startTime: '抽選日期：2026/12/04～2026/12/05（開始時間待公告）',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/Yb8OkpK' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/OnyNr9f' },
      ],
    },
    {
      store: 'Funbox－新竹巨城',
      startTime: '抽選日期：2026/12/04～2026/12/05（時間待公告）',
      items: [
        { name: 'BX-54 凱旋極神', url: 'https://lin.ee/WF5Zfs8' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/V9yyt07' },
      ],
    },
  ],
  新竹縣: [
    {
      store: 'Funbox－竹北遠東',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/x0gpksTb' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/OKIxAS1' },
      ],
    },
    {
      store: 'FunBox－享平方店',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/SWrxTgW' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/PP7StZS' },
      ],
    },
  ],
  苗栗縣: [
    {
      store: 'Funbox－苗栗尚順',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 20:30',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/5swL3xY' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/WmwFLqv' },
      ],
    },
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
    {
      store: 'Funbox－台中中友',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/vUh4LYI' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/Q31sVF0' },
      ],
    },
    {
      store: 'Funbox－新光三越台中中港店',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/ZFW7vny' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/Y05HnD0' },
      ],
    },
    {
      store: 'Funbox－台中遠東',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/NumzNqR' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/zlcWTlUR' },
      ],
    },
    {
      store: 'Funbox－麗寶一期',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/o7fFACt' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/y6iJ00g' },
      ],
    },
    {
      store: 'Funbox－台中新時代',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/sIFCEI4' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/xH7Kc3l' },
      ],
    },
    {
      store: 'Funbox－文心秀泰',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/y4FqBHB' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/sBUAl9I' },
      ],
    },
    {
      store: 'Funbox－台中Lalaport',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/5QVUno2' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/749HQ3i' },
      ],
    },
    {
      store: 'Funbox－台中漢神洲際',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/NxAknbv' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/N9CpXAS2' },
      ],
    },
  ],
  彰化縣: [
    {
      store: '來玩聚－員林店',
      startTime: '抽選/購買時間：2026/12/04 10:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神', url: 'https://lin.ee/ptdHu3D' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/zeXNr4n' },
      ],
    },
    {
      store: '來玩聚－彰化店',
      startTime: '抽選/購買時間：2026/12/04 10:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神', url: 'https://lin.ee/RzJeEjS' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/5Fq0MPth' },
      ],
    },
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
    {
      store: 'Funbox－嘉義遠東',
      startTime:
        '抽選資格時間：2026/12/04 11:00～2026/12/05 20:30；購買時間：12/4 11:00～21:30、12/5 11:00～20:30',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/Zfwj0MW' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/PIRtGqP' },
      ],
    },
    {
      store: 'Funbox－嘉義三越',
      startTime:
        '抽選開放：2026/12/04 11:00；購買資格券有效期間：12/4 11:00～22:00、12/5 11:00～21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/xGtLna7' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/6cQESZS' },
      ],
    },
    {
      store: 'Funbox－嘉義耐斯',
      startTime:
        '抽籤時間：2026/12/04 11:00～2026/12/05 21:00；中籤結帳：12/04 11:00～22:00、12/05 11:00～21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/OMXjSBp' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/twqe94x' },
      ],
    },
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
    {
      store: 'Funbox－南紡購物中心',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/WJebdDt' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/TeutJZF' },
      ],
    },
    {
      store: 'Funbox－台南新天地',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/q0RjjYG' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/xwJnxAM' },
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
    {
      store: 'Funbox－高雄漢神',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/s9mh8PP' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/vs22InI' },
      ],
    },
    {
      store: 'Funbox－高雄SOGO',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/s1S2CeR' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/tZEr5Vl' },
      ],
    },
    {
      store: 'Funbox－高雄大遠百',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/QjE1o6p' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/Z3rirzr' },
      ],
    },
    {
      store: 'Funbox－漢神巨蛋',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/rN3BRt6' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/xn3wBX2' },
      ],
    },
    {
      store: 'Funbox－夢時代二館',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/tKj1DW7' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/8oC9NXn' },
      ],
    },
    {
      store: 'Funbox－義享天地',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/VVM2FNW' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/UZDpkru' },
      ],
    },
    {
      store: 'Funbox－大魯閣新光',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/T9d4xtg' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/8ZtErs1' },
      ],
    },
    {
      store: '來玩聚－新楠店',
      startTime: '抽選/購買時間：2026/12/04 10:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/58Q07V4' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/wOssFZG' },
      ],
    },
    {
      store: '來玩聚－楠梓家樂福',
      startTime: '抽選/購買時間：2026/12/04 10:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/rBGnj1r' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/zLUY77C' },
      ],
    },
    {
      store: '來玩聚－鳳山家樂福',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/td3YhrA' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/sTNVsBz' },
      ],
    },
    {
      store: 'Funbox－義大二館',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/PIyaIMv' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/oNOREaA' },
      ],
    },
    {
      store: 'Funbox－高雄左營',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/t0KhBqD' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/ZRUk7Hx' },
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
    {
      store: 'Funbox－屏東太平洋',
      startTime: '抽選時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神', url: 'https://lin.ee/PKYZT66' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/ZnmkjOT' },
      ],
    },
    {
      store: 'Funbox－屏東環球',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 21:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/Qar4jlB' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/8PDdZtj' },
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
    {
      store: '來玩聚－台東家樂福',
      startTime: '抽選/購買時間：2026/12/04 11:00～2026/12/05 20:00',
      items: [
        { name: 'BX-54 凱旋極神0-70LP', url: 'https://lin.ee/5ShBl3r' },
        { name: 'CX-20 豪華改造組C', url: 'https://lin.ee/WI8Rdx4' },
      ],
    },
  ],
  澎湖縣: [],
};
