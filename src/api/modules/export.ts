import axios from 'axios';
import { baseURL } from '../config';

export interface ExportApi {
  year: string;
  status: string;
  unitName: string;
  eventName: string;
  eventType: string;
}
export const exportApi = {
  // 挂牌督导-导出已绑定清单
  exportQD: (): Promise<any> => {
    return axios.get(`${baseURL}/v1/listingSupervisorProject/exportListingProject`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },

  // 导出填报人员表格 /v1/fillUserExport
  exportFillUsers: (): Promise<any> => {
    return axios.get(`${baseURL}/v1/fillUserExport`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },

  // 导出专项督导
  exportSpecialSupervision: (): Promise<any> => {
    return axios.get(`${baseURL}/v1/specialSupervisionExport`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 证书模板导出
  exportCertificateTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/certificateTemplate/exportCertificateTemplate`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  //获奖信息批量下载
  exportAwardInfo: (ids): Promise<any> => {
    return axios.get(`${baseURL}/awardInfo/vagueAwardInfoDown?idList=${ids}`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 获奖信息下载模板
  awardInfoDownTemplate: (eventId: string): Promise<any> => {
    return axios.get(`${baseURL}/awardInfo/awardInfoDownTemplate?eventId=${eventId}`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  /**
   * 下载学校内部报名信息导入模板
   * @param {string} type challenge(挑战类),scientificInnovative(科创类),selection(评选类)
   * @returns
   */
  downRegistrationTemplate(type: string, eventId: string): Promise<any> {
    return axios.get(`${baseURL}/school/fill/downRegistrationTemplate?type=${type}&eventId=${eventId}`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 赛事导入模板下载
  downProjectTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/eventApplication/downEventImportTemplate`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 赛事导出
  exportEventTemplate: (params: any): Promise<any> => {
    return axios.post(`${baseURL}/eventApplication/exportCompetitionSelection`, params, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 赛事创建-报名信息-导出
  exportRegistrationInfo: (params: any): Promise<any> => {
    return axios.post(`${baseURL}/worksRegistration/exportPdf`, params, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 赛事创建-报名信息-导出推荐表
  exportRegistrationTemplate: (params: any): Promise<any> => {
    return axios.post(`${baseURL}/worksRegistration/exportRegistrationInfoRecommendWorks`, params, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },

  // 下载场地模板
  downSiteTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/placeInformation/placeInformationTeplateDown`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 下载年度计划模板
  downAnnualPlanTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/annualEventPlanManagement/annualEventPlanManagementTeplateDown`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 年度计划导出
  exportAnnualPlan: (params: any): Promise<any> => {
    return axios.get(`${baseURL}/annualEventPlanManagement/exportAnnualEventPlanManagement`, {
      params,
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 评审专家导入模板下载
  downReviewerTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/expert/expertReviewManagementTeplateDown`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 项目配置导入模板下载
  downProjectConfigTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/projectConfigurationInformation/importProjectConfigurationInformationTemplateDown`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 生成审查表zip
  exportReviewForm: (params: any): Promise<any> => {
    return axios.post(`${baseURL}/competition/registration/exportStudentReview`, params, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  //导出参赛证
  downloadCompetitionCertificate(eventId: number, ids: string): Promise<any> {
    return axios.get(
      `${baseURL}/competition/registration/downloadCompetitionCertificate?eventId=${eventId}&ids=${ids}`,
      {
        // responseType: 'blob',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
        },
      }
    );
  },
  //下载学生信息登记模板
  downStudentTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/competition/registration/competitionRegistrationInfoTeplateDown`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },

  // 裁判员导入模板下载
  downJudgeTemplate: (): Promise<any> => {
    return axios.get(`${baseURL}/referee/importRefereeTeplateDown`, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 区县审核导出
  exportDistrictAudit: (params: any): Promise<any> => {
    return axios.post(`${baseURL}/districtAudit/exportWorksRegistration`, params, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
  // 下载文件
  downloadFile: (url: string): Promise<any> => {
    return axios.get(url, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
      },
    });
  },
};
