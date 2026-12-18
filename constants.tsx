
import { ThirdParty, OpenType, Site, DeviceType, Metric, LogEntry, LogType } from './types';

export const MOCK_THIRD_PARTIES: ThirdParty[] = [
  {
    id: '1',
    name: '浙江电化学平台',
    appId: 'APP_88231923',
    appSecret: 'SECRET_*********',
    type: OpenType.EXTERNAL,
    validityStart: '2025-12-22',
    validityEnd: '2026-12-22',
    siteCount: 20
  }
];

export const MOCK_LOGS: LogEntry[] = [
  {
    id: 'L001',
    timestamp: '2025-05-22 10:30:15',
    thirdPartyName: '浙江电化学平台',
    type: LogType.CALL,
    endpoint: '/api/v1/realtime/metrics',
    status: 'success',
    duration: 124,
    requestPayload: '{"siteIds": ["1234"], "metrics": ["pv_p_real"]}',
    responsePayload: '{"status": 200, "data": [{"id": "1234", "val": 45.2}]}'
  },
  {
    id: 'L002',
    timestamp: '2025-05-22 10:31:02',
    thirdPartyName: '浙江电化学平台',
    type: LogType.PUSH,
    endpoint: '/webhook/site/status',
    status: 'success',
    duration: 350,
    requestPayload: '{"siteId": "1235", "status": "disabled"}',
    responsePayload: '{"received": true}'
  },
  {
    id: 'L003',
    timestamp: '2025-05-22 10:35:44',
    thirdPartyName: '浙江电化学平台',
    type: LogType.CALL,
    endpoint: '/api/v1/history/energy',
    status: 'failure',
    duration: 2400,
    requestPayload: '{"startTime": "2025-05-01", "endTime": "2025-05-21"}',
    responsePayload: '{"error": "Timeout", "code": 504}',
    message: 'Upstream service timeout'
  },
  {
    id: 'L004',
    timestamp: '2025-05-22 11:00:10',
    thirdPartyName: '深圳能源监控中心',
    type: LogType.PUSH,
    endpoint: '/data/sync/v2',
    status: 'success',
    duration: 89,
    requestPayload: '{"batch": 100, "type": "telemetry"}',
    responsePayload: '{"success": 100, "failed": 0}'
  }
];

export const MOCK_SITES: Site[] = [
  { id: '1234', name: '1000kVA站1', enterprise: '浙江嘉兴郁锦香酒店', location: '浙江省嘉兴市南湖区郁锦香酒店', inverters: 1, storage: 2, chargers: 3, meters: 4, status: 'enabled' },
  { id: '1235', name: '1#站', enterprise: '广州中山市四海智能装备有限公司', location: '广东省广州市越秀区广州站', inverters: 2, storage: 3, chargers: 4, meters: 5, status: 'disabled' },
  { id: '1236', name: '福建龙岩天后温泉康养酒店', enterprise: '福建省龙岩天后温泉酒店', location: '福建省龙岩市永定区永定土楼天后温泉康养酒店', inverters: 3, storage: 4, chargers: 5, meters: 6, status: 'enabled' },
  { id: '1237', name: '北京中关村科技园北区', enterprise: '北京科技发展有限公司', location: '北京市海淀区中关村', inverters: 10, storage: 5, chargers: 20, meters: 15, status: 'enabled' },
  { id: '1238', name: '上海陆家嘴金融中心储能项目', enterprise: '上海电力集团', location: '上海市浦东新区陆家嘴', inverters: 5, storage: 12, chargers: 0, meters: 8, status: 'enabled' },
  { id: '1239', name: '成都武侯智慧能源中心', enterprise: '成都高新科技', location: '四川省成都市武侯区', inverters: 4, storage: 2, chargers: 10, meters: 5, status: 'enabled' },
  { id: '1240', name: '西安大雁塔景区充电站', enterprise: '西安旅游开发', location: '陕西省西安市雁塔区', inverters: 0, storage: 1, chargers: 15, meters: 3, status: 'disabled' },
];

export const MOCK_METRICS: Metric[] = [
  { id: 'pv_m1', name: '逆变器有功功率', param: 'pv_p_real', type: '测点', description: '逆变器当前实时输出有功', category: '功率', deviceType: DeviceType.PV },
  { id: 'pv_m2', name: '逆变器无功功率', param: 'pv_p_reac', type: '测点', description: '逆变器当前实时输出无功', category: '功率', deviceType: DeviceType.PV },
  { id: 'pv_m3', name: '机内温度', param: 'pv_temp', type: '测点', description: '逆变器内部环境温度', category: '环境', deviceType: DeviceType.PV },
  { id: 'pv_i1', name: '今日发电量', param: 'pv_e_day', type: '指标', description: '当日累计发电总量', category: '电量', deviceType: DeviceType.PV },
  { id: 'pv_i2', name: '发电效率', param: 'pv_eff', type: '指标', description: '逆变器转换效率', category: '性能', deviceType: DeviceType.PV },
  { id: 'ess_m1', name: '电池SOC', param: 'ess_soc', type: '测点', description: '当前电池剩余电量百分比', category: '状态', deviceType: DeviceType.STORAGE },
  { id: 'ess_m2', name: '充放电功率', param: 'ess_p', type: '测点', description: '实时充放电功率值', category: '功率', deviceType: DeviceType.STORAGE },
  { id: 'ess_m3', name: '电池最高温度', param: 'ess_t_max', type: '测点', description: '电池簇最高单体温度', category: '环境', deviceType: DeviceType.STORAGE },
  { id: 'ess_i1', name: '今日充入电量', param: 'ess_e_chg', type: '指标', description: '当日累计充电总量', category: '电量', deviceType: DeviceType.STORAGE },
  { id: 'ess_i2', name: '今日放出电量', param: 'ess_e_dis', type: '指标', description: '当日累计放电总量', category: '电量', deviceType: DeviceType.STORAGE },
  { id: 'ev_m1', name: '充电电流', param: 'ev_curr', type: '测点', description: '当前充电输出电流', category: '电气', deviceType: DeviceType.CHARGER },
  { id: 'ev_m2', name: '枪头温度', param: 'ev_plug_temp', type: '测点', description: '充电枪头连接处温度', category: '安全', deviceType: DeviceType.CHARGER },
  { id: 'ev_i1', name: '今日充电次数', param: 'ev_cnt_day', type: '指标', description: '当日累计启动充电次数', category: '运营', deviceType: DeviceType.CHARGER },
  { id: 'ev_i2', name: '今日服务电量', param: 'ev_e_day', type: '指标', description: '当日累计充电服务总量', category: '运营', deviceType: DeviceType.CHARGER },
  { id: 'met_m1', name: '三相总有功功率', param: 'met_p_total', type: '测点', description: '总表实时总有功功率', category: '电气', deviceType: DeviceType.METER },
  { id: 'met_m2', name: '正向有功电能', param: 'met_e_fwd', type: '测点', description: '累计正向有功电能量', category: '电气', deviceType: DeviceType.METER },
  { id: 'met_i1', name: '峰期用电量', param: 'met_e_peak', type: '指标', description: '当日峰时段用电总量', category: '成本', deviceType: DeviceType.METER },
  { id: 'irr_m1', name: '水平面辐照度', param: 'irr_hor', type: '测点', description: '实时水平面太阳辐射强度', category: '环境', deviceType: DeviceType.IRRADIANCE },
  { id: 'irr_m2', name: '环境温度', param: 'amb_temp', type: '测点', description: '气象站实测环境温度', category: '环境', deviceType: DeviceType.IRRADIANCE },
  { id: 'gw_m1', name: 'CPU使用率', param: 'gw_cpu', type: '测点', description: '网关硬件CPU实时占用率', category: '诊断', deviceType: DeviceType.GATEWAY },
  { id: 'gw_m2', name: '在线状态', param: 'gw_status', type: '测点', description: '设备在线/离线状态标识', category: '通信', deviceType: DeviceType.GATEWAY },
  { id: 'tra_m1', name: '变压器负荷率', param: 'tra_load', type: '测点', description: '当前变压器负荷百分比', category: '安全', deviceType: DeviceType.TRANSFORMER },
  { id: 'tra_m2', name: '油温', param: 'tra_oil_temp', type: '测点', description: '变压器油箱顶部温度', category: '安全', deviceType: DeviceType.TRANSFORMER },
  { id: 'site_i1', name: '整站自洽率', param: 'site_sc_ratio', type: '指标', description: '站点能源自发自用与负荷匹配度', category: '能效', deviceType: DeviceType.SITE_LEVEL },
  { id: 'site_i2', name: '今日节省电费', param: 'site_save_rmb', type: '指标', description: '相比纯电网购电今日节省金额', category: '经济', deviceType: DeviceType.SITE_LEVEL },
  { id: 'site_i3', name: '碳排强度', param: 'site_co2_int', type: '指标', description: '单位用电量的碳排放值', category: '环保', deviceType: DeviceType.SITE_LEVEL },
];

const generateSites = (cityId: string, count: number) => {
  return Array.from({ length: count }, (_, i) => `${cityId}-site-${i + 1}`);
};

export const REGIONS = [
  { id: 'p1', name: '北京市', cities: [
    { id: 'bj-1', name: '东城区', sites: generateSites('bj-1', 5) },
    { id: 'bj-2', name: '西城区', sites: generateSites('bj-2', 3) },
    { id: 'bj-3', name: '朝阳区', sites: generateSites('bj-3', 12) },
    { id: 'bj-4', name: '海淀区', sites: generateSites('bj-4', 15) },
    { id: 'bj-5', name: '丰台区', sites: generateSites('bj-5', 6) },
    { id: 'bj-6', name: '石景山区', sites: generateSites('bj-6', 4) },
    { id: 'bj-7', name: '通州区', sites: generateSites('bj-7', 8) }
  ]},
  { id: 'p2', name: '天津市', cities: [
    { id: 'tj-1', name: '和平区', sites: generateSites('tj-1', 4) },
    { id: 'tj-2', name: '河西区', sites: generateSites('tj-2', 5) },
    { id: 'tj-3', name: '南开区', sites: generateSites('tj-3', 6) },
    { id: 'tj-4', name: '滨海新区', sites: generateSites('tj-4', 20) }
  ]},
  { id: 'p3', name: '河北省', cities: [
    { id: 'hb-1', name: '石家庄市', sites: generateSites('hb-1', 12) },
    { id: 'hb-2', name: '唐山市', sites: generateSites('hb-2', 10) },
    { id: 'hb-3', name: '秦皇岛市', sites: generateSites('hb-3', 5) },
    { id: 'hb-4', name: '邯郸市', sites: generateSites('hb-4', 8) },
    { id: 'hb-5', name: '保定市', sites: generateSites('hb-5', 11) },
    { id: 'hb-6', name: '雄安新区', sites: generateSites('hb-6', 15) }
  ]},
  { id: 'p4', name: '山西省', cities: [
    { id: 'sx-1', name: '太原市', sites: generateSites('sx-1', 10) },
    { id: 'sx-2', name: '大同市', sites: generateSites('sx-2', 6) },
    { id: 'sx-3', name: '临汾市', sites: generateSites('sx-3', 7) },
    { id: 'sx-4', name: '运城市', sites: generateSites('sx-4', 5) }
  ]},
  { id: 'p5', name: '内蒙古自治区', cities: [
    { id: 'nm-1', name: '呼和浩特市', sites: generateSites('nm-1', 8) },
    { id: 'nm-2', name: '包头市', sites: generateSites('nm-2', 7) },
    { id: 'nm-3', name: '鄂尔多斯市', sites: generateSites('nm-3', 14) },
    { id: 'nm-4', name: '呼伦贝尔市', sites: generateSites('nm-4', 4) }
  ]},
  { id: 'p6', name: '辽宁省', cities: [
    { id: 'ln-1', name: '沈阳市', sites: generateSites('ln-1', 12) },
    { id: 'ln-2', name: '大连市', sites: generateSites('ln-2', 15) },
    { id: 'ln-3', name: '鞍山市', sites: generateSites('ln-3', 6) }
  ]},
  { id: 'p7', name: '吉林省', cities: [
    { id: 'jl-1', name: '长春市', sites: generateSites('jl-1', 10) },
    { id: 'jl-2', name: '吉林市', sites: generateSites('jl-2', 6) }
  ]},
  { id: 'p8', name: '黑龙江省', cities: [
    { id: 'hlj-1', name: '哈尔滨市', sites: generateSites('hlj-1', 11) },
    { id: 'hlj-2', name: '大庆市', sites: generateSites('hlj-2', 9) },
    { id: 'hlj-3', name: '齐齐哈尔市', sites: generateSites('hlj-3', 5) }
  ]},
  { id: 'p9', name: '上海市', cities: [
    { id: 'sh-1', name: '黄浦区', sites: generateSites('sh-1', 8) },
    { id: 'sh-2', name: '徐汇区', sites: generateSites('sh-2', 9) },
    { id: 'sh-3', name: '静安区', sites: generateSites('sh-3', 7) },
    { id: 'sh-4', name: '浦东新区', sites: generateSites('sh-4', 35) },
    { id: 'sh-5', name: '闵行区', sites: generateSites('sh-5', 12) },
    { id: 'sh-6', name: '嘉定区', sites: generateSites('sh-6', 10) }
  ]},
  { id: 'p10', name: '江苏省', cities: [
    { id: 'js-1', name: '南京市', sites: generateSites('js-1', 18) },
    { id: 'js-2', name: '无锡市', sites: generateSites('js-2', 14) },
    { id: 'js-3', name: '徐州市', sites: generateSites('js-3', 10) },
    { id: 'js-4', name: '常州市', sites: generateSites('js-4', 12) },
    { id: 'js-5', name: '苏州市', sites: generateSites('js-5', 28) },
    { id: 'js-6', name: '南通市', sites: generateSites('js-6', 11) },
    { id: 'js-7', name: '盐城市', sites: generateSites('js-7', 9) }
  ]},
  { id: 'p11', name: '浙江省', cities: [
    { id: 'zj-1', name: '杭州市', sites: generateSites('zj-1', 25) },
    { id: 'zj-2', name: '宁波市', sites: generateSites('zj-2', 18) },
    { id: 'zj-3', name: '温州市', sites: generateSites('zj-3', 12) },
    { id: 'zj-4', name: '嘉兴市', sites: generateSites('zj-4', 15) },
    { id: 'zj-5', name: '湖州市', sites: generateSites('zj-5', 10) },
    { id: 'zj-6', name: '绍兴市', sites: generateSites('zj-6', 13) },
    { id: 'zj-7', name: '金华市', sites: generateSites('zj-7', 11) }
  ]},
  { id: 'p12', name: '安徽省', cities: [
    { id: 'ah-1', name: '合肥市', sites: generateSites('ah-1', 15) },
    { id: 'ah-2', name: '芜湖市', sites: generateSites('ah-2', 8) },
    { id: 'ah-3', name: '马鞍山市', sites: generateSites('ah-3', 6) }
  ]},
  { id: 'p13', name: '福建省', cities: [
    { id: 'fj-1', name: '福州市', sites: generateSites('fj-1', 12) },
    { id: 'fj-2', name: '厦门市', sites: generateSites('fj-2', 16) },
    { id: 'fj-3', name: '泉州市', sites: generateSites('fj-3', 14) },
    { id: 'fj-4', name: '漳州市', sites: generateSites('fj-4', 8) }
  ]},
  { id: 'p14', name: '江西省', cities: [
    { id: 'jx-1', name: '南昌市', sites: generateSites('jx-1', 10) },
    { id: 'jx-2', name: '赣州市', sites: generateSites('jx-2', 9) },
    { id: 'jx-3', name: '九江市', sites: generateSites('jx-3', 7) }
  ]},
  { id: 'p15', name: '山东省', cities: [
    { id: 'sd-1', name: '济南市', sites: generateSites('sd-1', 16) },
    { id: 'sd-2', name: '青岛市', sites: generateSites('sd-2', 22) },
    { id: 'sd-3', name: '烟台市', sites: generateSites('sd-3', 12) },
    { id: 'sd-4', name: '潍坊市', sites: generateSites('sd-4', 10) },
    { id: 'sd-5', name: '临沂市', sites: generateSites('sd-5', 11) }
  ]},
  { id: 'p16', name: '河南省', cities: [
    { id: 'hn-1', name: '郑州市', sites: generateSites('hn-1', 20) },
    { id: 'hn-2', name: '洛阳市', sites: generateSites('hn-2', 12) },
    { id: 'hn-3', name: '新乡市', sites: generateSites('hn-3', 8) }
  ]},
  { id: 'p17', name: '湖北省', cities: [
    { id: 'hubei-1', name: '武汉市', sites: generateSites('hubei-1', 25) },
    { id: 'hubei-2', name: '宜昌市', sites: generateSites('hubei-2', 10) },
    { id: 'hubei-3', name: '襄阳市', sites: generateSites('hubei-3', 9) }
  ]},
  { id: 'p18', name: '湖南省', cities: [
    { id: 'hunan-1', name: '长沙市', sites: generateSites('hunan-1', 18) },
    { id: 'hunan-2', name: '株洲市', sites: generateSites('hunan-2', 7) },
    { id: 'hunan-3', name: '岳阳市', sites: generateSites('hunan-3', 8) }
  ]},
  { id: 'p19', name: '广东省', cities: [
    { id: 'gd-1', name: '广州市', sites: generateSites('gd-1', 30) },
    { id: 'gd-2', name: '深圳市', sites: generateSites('gd-2', 45) },
    { id: 'gd-3', name: '珠海市', sites: generateSites('gd-3', 12) },
    { id: 'gd-4', name: '佛山市', sites: generateSites('gd-4', 18) },
    { id: 'gd-5', name: '东莞市', sites: generateSites('gd-5', 22) },
    { id: 'gd-6', name: '中山市', sites: generateSites('gd-6', 10) },
    { id: 'gd-7', name: '惠州市', sites: generateSites('gd-7', 11) }
  ]},
  { id: 'p20', name: '广西壮族自治区', cities: [
    { id: 'gx-1', name: '南宁市', sites: generateSites('gx-1', 12) },
    { id: 'gx-2', name: '柳州市', sites: generateSites('gx-2', 8) },
    { id: 'gx-3', name: '桂林市', sites: generateSites('gx-3', 7) }
  ]},
  { id: 'p21', name: '海南省', cities: [
    { id: 'hainan-1', name: '海口市', sites: generateSites('hainan-1', 8) },
    { id: 'hainan-2', name: '三亚市', sites: generateSites('hainan-2', 10) }
  ]},
  { id: 'p22', name: '重庆市', cities: [
    { id: 'cq-1', name: '渝中区', sites: generateSites('cq-1', 6) },
    { id: 'cq-2', name: '江北区', sites: generateSites('cq-2', 8) },
    { id: 'cq-3', name: '渝北区', sites: generateSites('cq-3', 15) },
    { id: 'cq-4', name: '两江新区', sites: generateSites('cq-4', 20) }
  ]},
  { id: 'p23', name: '四川省', cities: [
    { id: 'sc-1', name: '成都市', sites: generateSites('sc-1', 28) },
    { id: 'sc-2', name: '绵阳市', sites: generateSites('sc-2', 9) },
    { id: 'sc-3', name: '宜宾市', sites: generateSites('sc-3', 7) }
  ]},
  { id: 'p24', name: '贵州省', cities: [
    { id: 'gz-1', name: '贵阳市', sites: generateSites('gz-1', 10) },
    { id: 'gz-2', name: '遵义市', sites: generateSites('gz-2', 6) }
  ]},
  { id: 'p25', name: '云南省', cities: [
    { id: 'yn-1', name: '昆明市', sites: generateSites('yn-1', 12) },
    { id: 'yn-2', name: '大理白族自治州', sites: generateSites('yn-2', 5) }
  ]},
  { id: 'p26', name: '西藏自治区', cities: [
    { id: 'xz-1', name: '拉萨市', sites: generateSites('xz-1', 6) }
  ]},
  { id: 'p27', name: '陕西省', cities: [
    { id: 'sx-shan-1', name: '西安市', sites: generateSites('sx-shan-1', 22) },
    { id: 'sx-shan-2', name: '宝鸡市', sites: generateSites('sx-shan-2', 7) },
    { id: 'sx-shan-3', name: '咸阳市', sites: generateSites('sx-shan-3', 8) }
  ]},
  { id: 'p28', name: '甘肃省', cities: [
    { id: 'gs-1', name: '兰州市', sites: generateSites('gs-1', 10) },
    { id: 'gs-2', name: '嘉峪关市', sites: generateSites('gs-2', 4) }
  ]},
  { id: 'p29', name: '青海省', cities: [
    { id: 'qh-1', name: '西宁市', sites: generateSites('qh-1', 8) }
  ]},
  { id: 'p30', name: '宁夏回族自治区', cities: [
    { id: 'nx-1', name: '银川市', sites: generateSites('nx-1', 7) }
  ]},
  { id: 'p31', name: '新疆维吾尔自治区', cities: [
    { id: 'xj-1', name: '乌鲁木齐市', sites: generateSites('xj-1', 12) },
    { id: 'xj-2', name: '库尔勒市', sites: generateSites('xj-2', 6) }
  ]},
  { id: 'p32', name: '香港特别行政区', cities: [
    { id: 'hk-1', name: '香港岛', sites: generateSites('hk-1', 10) },
    { id: 'hk-2', name: '九龙', sites: generateSites('hk-2', 12) },
    { id: 'hk-3', name: '新界', sites: generateSites('hk-3', 15) }
  ]},
  { id: 'p33', name: '澳门特别行政区', cities: [
    { id: 'mo-1', name: '澳门半岛', sites: generateSites('mo-1', 8) },
    { id: 'mo-2', name: '氹仔', sites: generateSites('mo-2', 5) }
  ]},
  { id: 'p34', name: '台湾省', cities: [
    { id: 'tw-1', name: '台北市', sites: generateSites('tw-1', 20) },
    { id: 'tw-2', name: '高雄市', sites: generateSites('tw-2', 15) },
    { id: 'tw-3', name: '台中市', sites: generateSites('tw-3', 12) }
  ]},
];
