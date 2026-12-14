/** Site constants — single swap point for management data (spec §6.1) */
export const SITE = {
  formEmail: "teeraas.24@intl.zju.edu.cn",
  addressEn: "No. 718 East Haizhou Road, Haining, Jiaxing, Zhejiang",
  addressZh: "浙江省嘉兴市海宁市海州东路718号",
  /** Mini program QR image — supplied Dec 14 (A2 resolved) */
  qrImage: "/images/booking/mini-app-qr.jpg",
  /** Exact mini program name — null until A1 */
  miniProgramName: null as string | null,
  /** Gymnasium Building Manager (体育馆管家) — from the lobby signage, Dec 14 (A8 resolved) */
  frontDeskPhone: { landline: "87572273", mobile: "17858327596" } as
    | { landline: string; mobile: string }
    | null,
  /** Campus 7×24 hotlines — supplied Dec 14 (A9 resolved). Signage prints both
      area codes 0571 (0573); external callers dial the 0573 forms below.
      87572119 = urgent help below police level (medical has its own line);
      Campus Police is 87572110. */
  hotlines: {
    police: "0573-87572110",
    emergency: "0573-87572119",
    medical: "0573-87572120",
    campusService: "0573-87572114",
  },
  /** WeChat Official Account (A10 resolved Dec 14): 公共服务 → 体育场馆 reaches the booking mini program */
  wechatAccount: "浙大国际校区微后勤",
  /** Path inside the Official Account */
  wechatAccountPath: "公共服务 → 体育场馆",
  /** Instagram — confirmed absent Dec 14 (A11); stays null permanently */
  instagram: null as string | null,
} as const;
