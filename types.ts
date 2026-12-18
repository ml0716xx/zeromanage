
export enum OpenType {
  EXTERNAL = '对外开放',
  INTERNAL = '对内同步',
}

export enum DataPermissionVersion {
  BASIC = '基础版',
  ADVANCED = '高级版',
  CUSTOM = '自定义',
}

export enum LogType {
  CALL = '接口调用',
  PUSH = '数据推送',
}

export interface ThirdParty {
  id: string;
  name: string;
  appId: string;
  appSecret: string;
  type: OpenType;
  validityStart: string;
  validityEnd: string;
  siteCount: number;
}

export interface Site {
  id: string;
  name: string;
  enterprise: string;
  location: string;
  inverters: number;
  storage: number;
  chargers: number;
  meters: number;
  status: 'enabled' | 'disabled';
}

export interface Metric {
  id: string;
  name: string;
  param: string;
  type: '测点' | '指标';
  description: string;
  category: string;
  deviceType: DeviceType;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  thirdPartyName: string;
  type: LogType;
  endpoint: string;
  status: 'success' | 'failure';
  duration: number; // ms
  requestPayload: string;
  responsePayload: string;
  message?: string;
}

export enum DeviceType {
  PV = '光伏逆变器',
  STORAGE = '储能',
  CHARGER = '充电桩',
  METER = '电表',
  IRRADIANCE = '辐照仪',
  GATEWAY = '网关',
  TRANSFORMER = '变压器',
  SITE_LEVEL = '站点级指标',
}
