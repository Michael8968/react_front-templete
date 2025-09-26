// school_org_type 办别
export const SCHOOL_ORG_TYPE = [
  {
    value: 'PublicOwnership',
    label: '公办',
  },
  {
    value: 'PrivateOwnership',
    label: '民办',
  },
];

// 举办者类型 founder_type，founder_type_lv2，founder_type_lv3 三级联动
export const FOUNDER_TYPE = [
  {
    value: 'regional',
    label: '地方',
    children: [
      {
        value: 'jointVentureWithLegalPersonStatus',
        label: '具有法人资格的中外合作办',
        children: [
          {
            value: 'jointVentureWithLegalPersonStatus',
            label: '具有法人资格的中外合作办',
          },
        ],
      },
      {
        value: 'private',
        label: '民办',
        children: [
          {
            value: 'private',
            label: '民办',
          },
        ],
      },
      {
        value: 'collective',
        label: '集体',
        children: [
          {
            value: 'collective',
            label: '集体',
          },
        ],
      },
      {
        value: 'military',
        label: '部队',
        children: [
          {
            value: 'military',
            label: '部队',
          },
        ],
      },
      {
        value: 'publicInstitution',
        label: '事业单位',
        children: [
          {
            value: 'publicInstitution',
            label: '事业单位',
          },
        ],
      },
      {
        value: 'regionalEnterprise',
        label: '地方企业',
        children: [
          {
            value: 'regionalEnterprise',
            label: '地方企业',
          },
        ],
      },
      {
        value: 'otherDepartments',
        label: '其他部门',
        children: [
          {
            value: 'countyLevelOtherDepartments',
            label: '县级其他部门',
          },
          {
            value: 'districtLevelOtherDepartments',
            label: '地级其他部门',
          },
          {
            value: 'provincialLevelOtherDepartments',
            label: '省级其他部门',
          },
        ],
      },
      {
        value: 'educationDepartments',
        label: '教育部门',
        children: [
          {
            value: 'countyLevelEducationDepartments',
            label: '县级教育部门',
          },
          {
            value: 'districtLevelEducationDepartments',
            label: '地级教育部门',
          },
          {
            value: 'provincialLevelEducationDepartments',
            label: '省级教育部门',
          },
        ],
      },
    ],
  },
  {
    value: 'central',
    label: '中央',
    children: [
      {
        value: 'centralOtherDepartments',
        label: '中央其他部门',
        children: [
          {
            value: 'centralOtherDepartments',
            label: '中央其他部门',
          },
        ],
      },
      {
        value: 'centralEducationDepartment',
        label: '教育部门',
        children: [
          {
            value: 'centralEducationDepartment',
            label: '中央教育部门',
          },
        ],
      },
    ],
  },
];

// 学校性质 办学类型分组 办学类型 三级联动  中文版
export const SCHOOL_OPERATION_TYPE_CHINESE = [
  {
    value: '学前教育',
    label: '学前教育',
    children: [
      {
        value: '幼儿园',
        label: '幼儿园',
        children: [
          {
            value: '幼儿园',
            label: '幼儿园',
          },
          {
            value: '附设幼儿班',
            label: '附设幼儿班',
          },
        ],
      },
    ],
  },
  {
    value: '初等教育',
    label: '初等教育',
    children: [
      {
        value: '小学',
        label: '小学',
        children: [
          {
            value: '小学',
            label: '小学',
          },
          {
            value: '小学教学点',
            label: '小学教学点',
          },
          {
            value: '附设小学班',
            label: '附设小学班',
          },
        ],
      },
      {
        value: '成人小学',
        label: '成人小学',
        children: [
          {
            value: '职工小学',
            label: '职工小学',
          },
          {
            value: '农民工小学',
            label: '农民工小学',
          },
          {
            value: '小学班',
            label: '小学班',
          },
          {
            value: '扫盲班',
            label: '扫盲班',
          },
        ],
      },
    ],
  },
  {
    value: '中等教育',
    label: '中等教育',
    children: [
      {
        value: '普通初中',
        label: '普通初中',
        children: [
          {
            value: '初级中学',
            label: '初级中学',
          },
          {
            value: '九年一贯制学校',
            label: '九年一贯制学校',
          },
          {
            value: '附设普通初中班',
            label: '附设普通初中班',
          },
        ],
      },
      {
        value: '职业初中',
        label: '职业初中',
        children: [
          {
            value: '职业初中',
            label: '职业初中',
          },
          {
            value: '附设职业初中班',
            label: '附设职业初中班',
          },
        ],
      },
      {
        value: '成人初中',
        label: '成人初中',
        children: [
          {
            value: '成人职工初中',
            label: '成人职工初中',
          },
          {
            value: '成人农民初中',
            label: '成人农民初中',
          },
        ],
      },
      {
        value: '普通高中',
        label: '普通高中',
        children: [
          {
            value: '完全中学',
            label: '完全中学',
          },
          {
            value: '高级中学',
            label: '高级中学',
          },
          {
            value: '十二年一贯制学校',
            label: '十二年一贯制学校',
          },
          {
            value: '附设普通高中班',
            label: '附设普通高中班',
          },
        ],
      },
      {
        value: '成人高中',
        label: '成人高中',
        children: [
          {
            value: '成人职工高中',
            label: '成人职工高中',
          },
          {
            value: '成人农民高中',
            label: '成人农民高中',
          },
        ],
      },
      {
        value: '中等职业学校',
        label: '中等职业学校',
        children: [
          {
            value: '调整后中等职业学校',
            label: '调整后中等职业学校',
          },
          {
            value: '中等技术学校',
            label: '中等技术学校',
          },
          {
            value: '中等师范学校',
            label: '中等师范学校',
          },
          {
            value: '成人中等专业学校',
            label: '成人中等专业学校',
          },
          {
            value: '职业高中学校',
            label: '职业高中学校',
          },
          {
            value: '技工学校',
            label: '技工学校',
          },
          {
            value: '附设中职班',
            label: '附设中职班',
          },
          {
            value: '其他中职机构',
            label: '其他中职机构',
          },
        ],
      },
      {
        value: '工读学校',
        label: '工读学校',
        children: [
          {
            value: '工读学校',
            label: '工读学校',
          },
        ],
      },
    ],
  },
  {
    value: '特殊教育',
    label: '特殊教育',
    children: [
      {
        value: 'specialEducationSchool',
        label: '特殊教育学校',
        children: [
          { value: '盲人学校', label: '盲人学校' },
          { value: '聋人学校', label: '聋人学校' },
          { value: '弱智学校', label: '弱智学校' },
          { value: '其他特教学校', label: '其他特教学校' },
          { value: '附设特教班', label: '附设特教班' },
        ],
      },
    ],
  },
  {
    value: '其他教育',
    label: '其他教育',
    children: [
      {
        value: '进修机构',
        label: '进修机构',
        children: [
          {
            value: '进修机构',
            label: '进修机构',
          },
        ],
      },
      {
        value: '研究机构',
        label: '研究机构',
        children: [
          {
            value: '教育研究院',
            label: '教育研究院',
          },
        ],
      },
      {
        value: '实践机构',
        label: '实践机构',
        children: [
          {
            value: '实践基地',
            label: '实践基地',
          },
        ],
      },
    ],
  },
  {
    value: '培训机构',
    label: '培训机构',
    children: [
      {
        value: '培训机构',
        label: '培训机构',
        children: [
          {
            value: '培训机构',
            label: '培训机构',
          },
        ],
      },
    ],
  },
];

// 学校性质 办学类型分组 办学类型 三级联动  英文版  弹框  组织中心来的
export const SCHOOL_OPERATION_TYPE_ENGLISH = [
  {
    value: 'preSchoolEducation',
    label: '学前教育',
    children: [
      {
        value: 'kindergarten',
        label: '幼儿园',
        children: [
          {
            value: 'kindergarten',
            label: '幼儿园',
          },
          {
            value: 'attachedKindergartenClass',
            label: '附设幼儿班',
          },
        ],
      },
    ],
  },
  {
    value: 'primaryEducation',
    label: '初等教育',
    children: [
      {
        value: 'primarySchool',
        label: '小学',
        children: [
          {
            value: 'primarySchool',
            label: '小学',
          },
          {
            value: 'primarySchoolTeachingPoint',
            label: '小学教学点',
          },
          {
            value: 'attachedPrimarySchoolClass',
            label: '附设小学班',
          },
        ],
      },
      {
        value: 'adultPrimarySchool',
        label: '成人小学',
        children: [
          {
            value: 'staffPrimarySchool',
            label: '职工小学',
          },
          {
            value: 'migrantWorkerPrimarySchool',
            label: '农民工小学',
          },
          {
            value: 'primarySchoolClass',
            label: '小学班',
          },
          {
            value: 'literacyClass',
            label: '扫盲班',
          },
        ],
      },
    ],
  },
  {
    value: 'secondaryEducation',
    label: '中等教育',
    children: [
      {
        value: 'ordinaryJuniorHigh',
        label: '普通初中',
        children: [
          {
            value: 'ordinaryJuniorHighSchool',
            label: '初级中学',
          },
          {
            value: 'nineYearSystemSchool',
            label: '九年一贯制学校',
          },
          {
            value: 'attachedOrdinaryJuniorHighClass',
            label: '附设普通初中班',
          },
        ],
      },
      {
        value: 'vocationalJuniorHigh',
        label: '职业初中',
        children: [
          {
            value: 'vocationalJuniorHigh',
            label: '职业初中',
          },
          {
            value: 'attachedVocationalJuniorHighClass',
            label: '附设职业初中班',
          },
        ],
      },
      {
        value: 'adultJuniorHigh',
        label: '成人初中',
        children: [
          {
            value: 'adultEmployeeJuniorHigh',
            label: '成人职工初中',
          },
          {
            value: 'adultFarmerJuniorHigh',
            label: '成人农民初中',
          },
        ],
      },
      {
        value: 'ordinaryHighSchool',
        label: '普通高中',
        children: [
          {
            value: 'comprehensiveHighSchool',
            label: '完全中学',
          },
          {
            value: 'seniorHighSchool',
            label: '高级中学',
          },
          {
            value: 'twelveYearSystemSchool',
            label: '十二年一贯制学校',
          },
          {
            value: 'attachedOrdinaryHighSchoolClass',
            label: '附设普通高中班',
          },
        ],
      },
      {
        value: 'adultHighSchool',
        label: '成人高中',
        children: [
          {
            value: 'adultEmployeeHighSchool',
            label: '成人职工高中',
          },
          {
            value: 'adultFarmerHighSchool',
            label: '成人农民高中',
          },
        ],
      },
      {
        value: 'secondaryVocationalSchool',
        label: '中等职业学校',
        children: [
          {
            value: 'adjustedSecondaryVocationalSchool',
            label: '调整后中等职业学校',
          },
          {
            value: 'secondaryTechnicalSchool',
            label: '中等技术学校',
          },
          {
            value: 'secondaryNormalSchool',
            label: '中等师范学校',
          },
          {
            value: 'adultSecondaryProfessionalSchool',
            label: '成人中等专业学校',
          },
          {
            value: 'vocationalHighSchool',
            label: '职业高中学校',
          },
          {
            value: 'technicalSchool',
            label: '技工学校',
          },
          {
            value: 'attachedVocationalClass',
            label: '附设中职班',
          },
          {
            value: 'otherVocationalInstitutions',
            label: '其他中职机构',
          },
        ],
      },
      {
        value: 'workStudySchool',
        label: '工读学校',
        children: [
          {
            value: 'workStudySchool',
            label: '工读学校',
          },
        ],
      },
    ],
  },
  {
    value: 'specialEducation',
    label: '特殊教育',
    children: [
      {
        value: 'specialEducationSchool',
        label: '特殊教育学校',
        children: [
          { value: 'schoolForBlind', label: '盲人学校' },
          { value: 'schoolForDeaf', label: '聋人学校' },
          { value: 'schoolForIntellectuallyDisabled', label: '弱智学校' },
          { value: 'otherSpecialEducationSchools', label: '其他特教学校' },
          { value: 'attachedSpecialEducationClasses', label: '附设特教班' },
        ],
      },
    ],
  },
  {
    value: 'otherEducation',
    label: '其他教育',
    children: [
      {
        value: 'jinxingInstitution',
        label: '进修机构',
        children: [
          {
            value: 'jinxingInstitution',
            label: '进修机构',
          },
        ],
      },
      {
        value: 'researchInstitution',
        label: '研究机构',
        children: [
          {
            value: 'educationResearchInstitute',
            label: '教育研究院',
          },
        ],
      },
      {
        value: 'practiceInstitution',
        label: '实践机构',
        children: [
          {
            value: 'practiceBase',
            label: '实践基地',
          },
        ],
      },
    ],
  },
  {
    value: 'trainingInstitution',
    label: '培训机构',
    children: [
      {
        value: 'trainingInstitution',
        label: '培训机构',
        children: [
          {
            value: 'trainingInstitution',
            label: '培训机构',
          },
        ],
      },
    ],
  },
];

// 城乡类型 城乡类型分组联动
export const TOWN_NATURE = [
  {
    value: 'urbanArea',
    label: '城镇',
    children: [
      {
        value: 'urbanArea',
        label: '城区',
        children: [
          {
            value: 'urbanArea_master',
            label: '主城区',
          },
          {
            value: 'urbanArea_integration',
            label: '城乡结合区',
          },
        ],
      },
    ],
  },
  {
    value: 'townDistrict',
    label: '镇区',
    children: [
      {
        value: 'townDistrict_center',
        label: '镇中心区',
      },
      {
        value: 'townDistrict_integration',
        label: '镇乡结合区',
      },
      {
        value: 'townDistrict_special',
        label: '特殊区域',
      },
    ],
  },
  {
    value: 'ruralArea',
    label: '乡村',
    children: [
      { value: 'ruralArea_master', label: '乡中心区' },
      { value: 'ruralArea_village', label: '村庄' },
    ],
  },
];

// 办学组织形式
export const SCHOOL_ORG_FORM = [
  { value: 'regular', label: '正常' },
  { value: 'attachedClass', label: '附设班' },
  { value: 'teachingPoint', label: '教学点' },
];
// 举办者名称
export const FOUNDER_NAME = [
  { value: 'districtEducationDepartment', label: '地级教育部门' },
  { value: 'provincialEducationDepartment', label: '省级教育部门' },
  { value: 'centralEducationDepartment', label: '中央教育部门' },
  { value: 'countyEducationDepartment', label: '县级教育部门' },
  { value: 'districtOtherDepartments', label: '地级其他部门' },
  { value: 'provincialOtherDepartments', label: '省级其他部门' },
  { value: 'centralOtherDepartments', label: '中央其他部门' },
  { value: 'countyOtherDepartments', label: '县级其他部门' },
  { value: 'localEnterprise', label: '地方企业' },
  { value: 'publicInstitution', label: '事业单位' },
  { value: 'armyUnit', label: '部队' },
  { value: 'collectiveOrganization', label: '集体' },
  { value: 'privateEstablishment', label: '民办' },
];
// 性别
export const GENDER = [
  {
    label: '男',
    value: 'male',
  },
  {
    label: '女',
    value: 'female',
  },
];

/* 教职工来源 source_of_staff */
export const STAFF_SOURCE = [
  {
    label: '招聘',
    value: 'recruitment',
    children: [
      {
        label: '应届毕业生',
        value: 'new_graduate',
      },
      {
        label: '往届毕业生',
        value: 'previous_graduate',
      },
      {
        label: '民办教师转正',
        value: 'private_teacher_regularized',
      },
      {
        label: '代课教师考录',
        value: 'substitute_teacher_passed_exam',
      },
      {
        label: '其他招聘',
        value: 'other_recruitment',
      },
    ],
  },
  {
    label: '军队转业、复员',
    value: 'military_transfer_retirement',
  },
  {
    label: '调入',
    value: 'transfer_in',
  },
  {
    label: '引进人才',
    value: 'talent_acquisition',
  },
  {
    label: '其他',
    value: 'other',
  },
];
/* 用人形式 */
export const STAFFING_ARRANGEMENT = [
  {
    label: '人事代理',
    value: 'personnel_agent',
  },
  {
    label: '劳务派遣',
    value: 'labor_dispatch',
  },
  {
    label: '其他',
    value: 'other',
  },
];
/* 现岗位等级 */
export const POSITION_LEVEL = [
  {
    label: '教师岗位',
    value: 'teacher_position',
    children: [
      {
        label: '专业技术岗位一级',
        value: 'professional_technical_position_level_one',
      },
      {
        label: '专业技术岗位二级',
        value: 'professional_technical_position_level_two',
      },
      {
        label: '专业技术岗位三级',
        value: 'professional_technical_position_level_three',
      },
      {
        label: '专业技术岗位四级',
        value: 'professional_technical_position_level_four',
      },
      {
        label: '专业技术岗位五级',
        value: 'professional_technical_position_level_five',
      },
      {
        label: '专业技术岗位六级',
        value: 'professional_technical_position_level_six',
      },
      {
        label: '专业技术岗位七级',
        value: 'professional_technical_position_level_seven',
      },
      {
        label: '专业技术岗位八级',
        value: 'professional_technical_position_level_eight',
      },
      {
        label: '专业技术岗位九级',
        value: 'professional_technical_position_level_nine',
      },
      {
        label: '专业技术岗位十级',
        value: 'professional_technical_position_level_ten',
      },
      {
        label: '专业技术岗位十一级',
        value: 'professional_technical_position_level_eleven',
      },
      {
        label: '专业技术岗位十二级',
        value: 'professional_technical_position_level_twelve',
      },
      {
        label: '专业技术岗位十三级',
        value: 'professional_technical_position_level_thirteen',
      },
      {
        label: '未聘任专业技术职务',
        value: 'unappointed_professional_technical_position',
      },
    ],
  },
  {
    label: '其他专业技术岗位',
    value: 'other_specialist_technical_position',
    children: [
      {
        label: '专业技术岗位一级',
        value: 'other_professional_technical_position_level_one',
      },
      {
        label: '专业技术岗位二级',
        value: 'other_professional_technical_position_level_two',
      },
      {
        label: '专业技术岗位三级',
        value: 'other_professional_technical_position_level_three',
      },
      {
        label: '专业技术岗位四级',
        value: 'other_professional_technical_position_level_four',
      },
      {
        label: '专业技术岗位五级',
        value: 'other_professional_technical_position_level_five',
      },
      {
        label: '专业技术岗位六级',
        value: 'other_professional_technical_position_level_six',
      },
      {
        label: '专业技术岗位七级',
        value: 'other_professional_technical_position_level_seven',
      },
      {
        label: '专业技术岗位八级',
        value: 'other_professional_technical_position_level_eight',
      },
      {
        label: '专业技术岗位九级',
        value: 'other_professional_technical_position_level_nine',
      },
      {
        label: '专业技术岗位十级',
        value: 'other_professional_technical_position_level_ten',
      },
      {
        label: '专业技术岗位十一级',
        value: 'other_professional_technical_position_level_eleven',
      },
      {
        label: '专业技术岗位十二级',
        value: 'other_professional_technical_position_level_twelve',
      },
      {
        label: '专业技术岗位十三级',
        value: 'other_professional_technical_position_level_thirteen',
      },
    ],
  },
  {
    label: '管理岗位',
    value: 'management_position',
    children: [
      {
        label: '管理岗位一级',
        value: 'management_position_level_one',
      },
      {
        label: '管理岗位二级',
        value: 'management_position_level_two',
      },
      {
        label: '管理岗位三级',
        value: 'management_position_level_three',
      },
      {
        label: '管理岗位四级',
        value: 'management_position_level_four',
      },
      {
        label: '管理岗位五级',
        value: 'management_position_level_five',
      },
      {
        label: '管理岗位六级',
        value: 'management_position_level_six',
      },
      {
        label: '管理岗位七级',
        value: 'management_position_level_seven',
      },
      {
        label: '管理岗位八级',
        value: 'management_position_level_eight',
      },
      {
        label: '管理岗位八级',
        value: 'management_position_level_night',
      },
      {
        label: '管理岗位十级',
        value: 'management_position_level_ten',
      },
      {
        label: '无',
        value: 'none',
      },
    ],
  },
  {
    label: '工勤技能岗位',
    value: 'skilled_labor_position',
    children: [
      {
        label: '工勤技能岗位一级',
        value: 'skilled_labor_skill_level_one',
      },
      {
        label: '工勤技能岗位二级',
        value: 'skilled_labor_skill_level_two',
      },
      {
        label: '工勤技能岗位三级',
        value: 'skilled_labor_skill_level_three',
      },
      {
        label: '工勤技能岗位四级',
        value: 'skilled_labor_skill_level_four',
      },
      {
        label: '工勤技能岗位五级',
        value: 'skilled_labor_skill_level_five',
      },
      {
        label: '无',
        value: 'none',
      },
    ],
  },
  {
    label: '普通工',
    value: 'ordinary_worker',
  },
  {
    label: '未评(试用期)',
    value: 'unassessed_trial_period',
  },
  {
    label: '未评(其他)',
    value: 'unassessed_other',
  },
];

/* 教职工类别  staff_category*/
export const STAFF_TYPE = [
  {
    label: '校本部教职工',
    value: 'campus_faculty',
  },
  {
    label: '专任教师',
    value: 'full_time_teacher',
  },
  {
    label: '行政人员',
    value: 'administrative_staff',
  },
  {
    label: '教辅人员',
    value: 'teaching_assistant',
  },
  {
    label: '工勤人员',
    value: 'service_worker',
  },
  {
    label: '聘请校外教师',
    value: 'external_teacher_hired',
  },
  {
    label: '专职辅导员',
    value: 'full_time_counselor',
  },
  {
    label: '科研机构人员',
    value: 'research_institution_staff',
  },
  {
    label: '校办企业职工',
    value: 'school_affiliated_enterprise_employee',
  },
  {
    label: '其他附设机构人员',
    value: 'other_attached_unit_staff',
  },
  {
    label: '校办企业职工',
    value: 'university_affiliated_enterprise_employee',
  },
  {
    label: '园长',
    value: 'principal',
  },
  {
    label: '副院长',
    value: 'deputy_director',
  },
  {
    label: '其他行政人员',
    value: 'other_administrative_staff',
  },

  {
    label: '卫生保健人员',
    value: 'health_care_worker',
  },
  {
    label: '保育员',
    value: 'nursery_attendant',
  },
  {
    label: '工勤人员',
    value: 'service_personnel',
  },
  {
    label: '其他',
    value: 'other',
  },
];

/* 签订合同情况 contract_signing_status */
export const SINGIN_CONTRACT_TYPE = [
  {
    label: '未签合同',
    value: 'no_contract',
  },
  {
    label: '聘用合同',
    value: 'employment_contract',
  },
  {
    label: '劳动合同',
    value: 'labor_contract',
  },
  {
    label: '其他合同',
    value: 'other_contract',
  },
];
// 国籍地区
export const countries = [
  { label: '中国', value: 'CN' },
  { label: '阿富汗', value: 'AF' },
  { label: '安哥拉', value: 'AO' },
  { label: '安圭拉', value: 'AI' },
  { label: '阿尔巴尼亚', value: 'AL' },
  { label: '安道尔', value: 'AD' },
  { label: '荷属安的列斯', value: 'AN' },
  { label: '阿联酋', value: 'AE' },
  { label: '阿根廷', value: 'AR' },
  { label: '亚美尼亚', value: 'AM' },
  { label: '美属萨摩亚', value: 'AS' },
  { label: '法属南部领地', value: 'TF' },
  { label: '安提瓜和巴布达', value: 'AG' },
  { label: '澳大利亚', value: 'AU' },
  { label: '奥地利', value: 'AT' },
  { label: '阿塞拜疆', value: 'AZ' },
  { label: '布隆迪', value: 'BI' },
  { label: '比利时', value: 'BE' },
  { label: '贝宁', value: 'BJ' },
  { label: '布基纳法索', value: 'BF' },
  { label: '孟加拉国', value: 'BD' },
  { label: '保加利亚', value: 'BG' },
  { label: '巴林', value: 'BH' },
  { label: '巴哈马', value: 'BS' },
  { label: '波黑', value: 'BA' },
  { label: '白俄罗斯', value: 'BY' },
  { label: '伯利兹', value: 'BZ' },
  { label: '百慕大', value: 'BM' },
  { label: '玻利维亚', value: 'BO' },
  { label: '巴西', value: 'BR' },
  { label: '巴巴多斯', value: 'BB' },
  { label: '文莱', value: 'BN' },
  { label: '不丹', value: 'BT' },
  { label: '布维岛', value: 'BV' },
  { label: '博茨瓦纳', value: 'BW' },
  { label: '中非', value: 'CF' },
  { label: '加拿大', value: 'CA' },
  { label: '科科斯（基林）群岛', value: 'CC' },
  { label: '瑞士', value: 'CH' },
  { label: '智利', value: 'CL' },
  { label: '阿鲁巴', value: 'AW' },
  { label: '科特迪瓦', value: 'CI' },
  { label: '喀麦隆', value: 'CM' },
  { label: '刚果（金）', value: 'CD' },
  { label: '刚果（布）', value: 'CG' },
  { label: '库克群岛', value: 'CK' },
  { label: '哥伦比亚', value: 'CO' },
  { label: '科摩罗', value: 'KM' },
  { label: '佛得角', value: 'CV' },
  { label: '哥斯达黎加', value: 'CR' },
  { label: '古巴', value: 'CU' },
  { label: '圣诞岛', value: 'CX' },
  { label: '开曼群岛', value: 'KY' },
  { label: '塞浦路斯', value: 'CY' },
  { label: '捷克', value: 'CZ' },
  { label: '德国', value: 'DE' },
  { label: '吉布提', value: 'DJ' },
  { label: '多米尼克', value: 'DM' },
  { label: '丹麦', value: 'DK' },
  { label: '多米尼加', value: 'DO' },
  { label: '阿尔及利亚', value: 'DZ' },
  { label: '厄瓜多尔', value: 'EC' },
  { label: '埃及', value: 'EG' },
  { label: '厄立特里亚', value: 'ER' },
  { label: '西撒哈拉', value: 'EH' },
  { label: '西班牙', value: 'ES' },
  { label: '爱沙尼亚', value: 'EE' },
  { label: '埃塞俄比亚', value: 'ET' },
  { label: '芬兰', value: 'FI' },
  { label: '斐济', value: 'FJ' },
  { label: '福克兰群岛（马尔维纳斯）', value: 'FK' },
  { label: '法国', value: 'FR' },
  { label: '法罗群岛', value: 'FO' },
  { label: '密克罗尼西亚联邦', value: 'FM' },
  { label: '加蓬', value: 'GA' },
  { label: '英国', value: 'GB' },
  { label: '格鲁吉亚', value: 'GE' },
  { label: '加纳', value: 'GH' },
  { label: '直布罗陀', value: 'GI' },
  { label: '几内亚', value: 'GN' },
  { label: '瓜德罗普', value: 'GP' },
  { label: '冈比亚', value: 'GM' },
  { label: '几内亚比绍', value: 'GW' },
  { label: '赤道几内亚', value: 'GQ' },
  { label: '希腊', value: 'GR' },
  { label: '格林纳达', value: 'GD' },
  { label: '格陵兰', value: 'GL' },
  { label: '危地马拉', value: 'GT' },
  { label: '法属圭亚那', value: 'GF' },
  { label: '关岛', value: 'GU' },
  { label: '圭亚那', value: 'GY' },
  { label: '香港(中国)', value: 'HK' },
  { label: '赫德岛和麦克唐纳岛', value: 'HM' },
  { label: '洪都拉斯', value: 'HN' },
  { label: '克罗地亚', value: 'HR' },
  { label: '海地', value: 'HT' },
  { label: '匈牙利', value: 'HU' },
  { label: '印度尼西亚', value: 'ID' },
  { label: '印度', value: 'IN' },
  { label: '英属印度洋领地', value: 'IO' },
  { label: '爱尔兰', value: 'IE' },
  { label: '伊朗', value: 'IR' },
  { label: '伊拉克', value: 'IQ' },
  { label: '冰岛', value: 'IS' },
  { label: '以色列', value: 'IL' },
  { label: '意大利', value: 'IT' },
  { label: '牙买加', value: 'JM' },
  { label: '约旦', value: 'JO' },
  { label: '日本', value: 'JP' },
  { label: '哈萨克斯坦', value: 'KZ' },
  { label: '肯尼亚', value: 'KE' },
  { label: '吉尔吉斯斯坦', value: 'KG' },
  { label: '柬埔寨', value: 'KH' },
  { label: '基里巴斯', value: 'KI' },
  { label: '圣基茨和尼维斯', value: 'KN' },
  { label: '韩国', value: 'KR' },
  { label: '科威特', value: 'KW' },
  { label: '老挝', value: 'LA' },
  { label: '黎巴嫩', value: 'LB' },
  { label: '利比里亚', value: 'LR' },
  { label: '利比亚', value: 'LY' },
  { label: '圣卢西亚', value: 'LC' },
  { label: '列支敦士登', value: 'LI' },
  { label: '斯里兰卡', value: 'LK' },
  { label: '莱索托', value: 'LS' },
  { label: '立陶宛', value: 'LT' },
  { label: '卢森堡', value: 'LU' },
  { label: '拉脱维亚', value: 'LV' },
  { label: '澳门(中国)', value: 'MO' },
  { label: '摩洛哥', value: 'MA' },
  { label: '摩纳哥', value: 'MC' },
  { label: '摩尔多瓦', value: 'MD' },
  { label: '马达加斯加', value: 'MG' },
  { label: '马尔代夫', value: 'MV' },
  { label: '墨西哥', value: 'MX' },
  { label: '马绍尔群岛', value: 'MH' },
  { label: '马其顿', value: 'MK' },
  { label: '马里', value: 'ML' },
  { label: '马耳他', value: 'MT' },
  { label: '缅甸', value: 'MM' },
  { label: '蒙古', value: 'MN' },
  { label: '北马里亚纳', value: 'MP' },
  { label: '莫桑比亚', value: 'MZ' },
  { label: '毛里塔尼亚', value: 'MR' },
  { label: '蒙特塞拉特', value: 'MS' },
  { label: '马提尼克', value: 'MQ' },
  { label: '毛里求斯', value: 'MU' },
  { label: '马拉维', value: 'MW' },
  { label: '马来西亚', value: 'MY' },
  { label: '马约特', value: 'YT' },
  { label: '纳米比亚', value: 'NA' },
  { label: '新喀里多尼亚', value: 'NC' },
  { label: '尼日尔', value: 'NE' },
  { label: '诺福克岛', value: 'NF' },
  { label: '尼日利亚', value: 'NG' },
  { label: '尼加拉瓜', value: 'NI' },
  { label: '纽埃', value: 'NU' },
  { label: '荷兰', value: 'NL' },
  { label: '挪威', value: 'NO' },
  { label: '尼泊尔', value: 'NP' },
  { label: '瑙鲁', value: 'NR' },
  { label: '新西兰', value: 'NZ' },
  { label: '阿曼', value: 'OM' },
  { label: '巴基斯坦', value: 'PK' },
  { label: '巴拿马', value: 'PA' },
  { label: '皮特凯恩', value: 'PN' },
  { label: '秘鲁', value: 'PE' },
  { label: '菲律宾', value: 'PH' },
  { label: '帕劳', value: 'PW' },
  { label: '巴布亚新几内亚', value: 'PG' },
  { label: '波兰', value: 'PL' },
  { label: '波多黎各', value: 'PR' },
  { label: '朝鲜', value: 'KP' },
  { label: '葡萄牙', value: 'PT' },
  { label: '巴拉圭', value: 'PY' },
  { label: '法属波利尼西亚', value: 'PF' },
  { label: '卡塔尔', value: 'QA' },
  { label: '留尼汪', value: 'RE' },
  { label: '罗马尼亚', value: 'RO' },
  { label: '俄罗斯联邦', value: 'RU' },
  { label: '卢旺达', value: 'RW' },
  { label: '沙特阿拉伯', value: 'SA' },
  { label: '苏丹', value: 'SD' },
  { label: '塞内加尔', value: 'SN' },
  { label: '新加坡', value: 'SG' },
  { label: '圣赫勒拿', value: 'SH' },
  { label: '斯瓦尔巴岛和扬马延岛', value: 'SJ' },
  { label: '所罗门群岛', value: 'SB' },
  { label: '塞拉利昂', value: 'SL' },
  { label: '萨尔瓦多', value: 'SV' },
  { label: '圣马力诺', value: 'SM' },
  { label: '索马里', value: 'SO' },
  { label: '圣皮埃尔和密克隆', value: 'PM' },
  { label: '圣多美和普林西比', value: 'ST' },
  { label: '苏里南', value: 'SR' },
  { label: '斯洛伐克', value: 'SK' },
  { label: '斯洛文尼亚', value: 'SI' },
  { label: '瑞典', value: 'SE' },
  { label: '斯威士兰', value: 'SZ' },
  { label: '塞舌尔', value: 'SC' },
  { label: '叙利亚', value: 'SY' },
  { label: '特克斯和凯科斯群岛', value: 'TC' },
  { label: '乍得', value: 'TD' },
  { label: '多哥', value: 'TG' },
  { label: '泰国', value: 'TH' },
  { label: '塔吉克斯坦', value: 'TJ' },
  { label: '托克劳', value: 'TK' },
  { label: '土库曼斯坦', value: 'TM' },
  { label: '东帝汶', value: 'TL' },
  { label: '汤加', value: 'TO' },
  { label: '特立尼达和多巴哥', value: 'TT' },
  { label: '突尼斯', value: 'TN' },
  { label: '土耳其', value: 'TR' },
  { label: '图瓦卢', value: 'TV' },
  { label: '台湾(中国)', value: 'TW' },
  { label: '坦桑尼亚', value: 'TZ' },
  { label: '乌干达', value: 'UG' },
  { label: '乌克兰', value: 'UA' },
  { label: '美国本土外小岛屿', value: 'UM' },
  { label: '乌拉圭', value: 'UY' },
  { label: '美国', value: 'US' },
  { label: '乌兹别克斯坦', value: 'UZ' },
  { label: '梵蒂冈', value: 'VA' },
  { label: '圣文森特和格林纳丁斯', value: 'VC' },
  { label: '委内瑞拉', value: 'VE' },
  { label: '英属维尔京群岛', value: 'VG' },
  { label: '美属维尔京群岛', value: 'VI' },
  { label: '越南', value: 'VN' },
  { label: '瓦努阿图', value: 'VU' },
  { label: '瓦利斯和富图纳', value: 'WF' },
  { label: '萨摩亚', value: 'WS' },
  { label: '也门', value: 'YE' },
  { label: '南斯拉夫', value: 'YU' }, // 注意：南斯拉夫已不存在，现为塞尔维亚、黑山等国家
  { label: '南非', value: 'ZA' },
  { label: '赞比亚', value: 'ZM' },
  { label: '津巴布韦', value: 'ZW' },
];

/** 证件类型 */
export const ID_TYPE = [
  { label: '居民身份证', value: 'resident_id_card' },
  { label: '军官证', value: 'military_officer_id' },
  { label: '士兵证', value: 'soldier_id' },
  { label: '文职干部证', value: 'civilian_officer_id' },
  { label: '部队离退休证', value: 'military_retiree_id' },
  { label: '香港特区护照/身份证明', value: 'hong_kong_passport_id' },
  { label: '澳门特区护照/身份证明', value: 'macau_passport_id' },
  { label: '台湾居民来往大陆通行证', value: 'taiwan_resident_travel_permit' },
  { label: '境外永久居住证', value: 'overseas_permanent_residence_permit' },
  { label: '护照', value: 'passport' },
  { label: '出生证明', value: 'birth_certificate' },
  { label: '户口薄', value: 'household_register' },
  { label: '其他', value: 'other' },
];
/** 民族 */
export const ETHNICITIES = [
  { label: '汉族', value: 'Han' },
  { label: '朝鲜族', value: 'Caoxian' },
  { label: '锡伯族', value: 'Xibe' },
  { label: '壮族', value: 'Zhuang' },
  { label: '回族', value: 'Hui' },
  { label: '满族', value: 'Man' },
  { label: '维吾尔族', value: 'Uyghur' },
  { label: '苗族', value: 'Miao' },
  { label: '彝族', value: 'Yi' },
  { label: '土家族', value: 'Tujia' },
  { label: '藏族', value: 'Tibetan' },
  { label: '蒙古族', value: 'Mongolian' },
  { label: '布依族', value: 'Buyi' },
  { label: '侗族', value: 'Dong' },
  { label: '瑶族', value: 'Yao' },
  { label: '白族', value: 'Bai' },
  { label: '哈尼族', value: 'Hani' },
  { label: '傣族', value: 'Dai' },
  { label: '黎族', value: 'Li' },
  { label: '傈僳族', value: 'Lisu' },
  { label: '佤族', value: 'Wa' },
  { label: '畲族', value: 'She' },
  { label: '高山族', value: 'Gaoshan' },
  { label: '拉祜族', value: 'Lahu' },
  { label: '水族', value: 'Water' },
  { label: '东乡族', value: 'Dongxiang' },
  { label: '纳西族', value: 'Naxi' },
  { label: '景颇族', value: 'Jingpo' },
  { label: '柯尔克孜族', value: 'Kirgiz' },
  { label: '土族', value: 'Tu' },
  { label: '达斡尔族', value: 'Daur' },
  { label: '仫佬族', value: 'Mulam' },
  { label: '羌族', value: 'Qiang' },
  { label: '布朗族', value: 'Blang' },
  { label: '撒拉族', value: 'Salar' },
  { label: '毛南族', value: 'Maonan' },
  { label: '仡佬族', value: 'Gelao' },
  { label: '阿昌族', value: 'Achang' },
  { label: '普米族', value: 'Pumi' },
  { label: '塔吉克族', value: 'Tajik' },
  { label: '怒族', value: 'Nu' },
  { label: '乌孜别克族', value: 'Uzbek' },
  { label: '俄罗斯族', value: 'Russian' },
  { label: '鄂温克族', value: 'Evenki' },
  { label: '德昂族', value: "De'ang" },
  { label: '保安族', value: 'Bonan' },
  { label: '裕固族', value: 'Yugur' },
  { label: '京族', value: 'Jing' },
  { label: '塔塔尔族', value: 'Tatar' },
  { label: '独龙族', value: 'Derung' },
  { label: '鄂伦春族', value: 'Oroqen' },
  { label: '赫哲族', value: 'Hezhe' },
  { label: '门巴族', value: 'Monba' },
  { label: '珞巴族', value: 'Lhoba' },
  { label: '基诺族', value: 'Jino' },
  { label: '哈萨克族', value: 'Kazak' },
];

// 政治面貌
export const POLITICAL_STATUS = [
  {
    label: '中国共产党党员',
    value: 'CPC_Member',
  },
  {
    label: '中国共产党预备党员',
    value: 'CPC_Prepare_Member',
  },
  {
    label: '中国共产主义青年团团员',
    value: 'CYL_Member',
  },
  {
    label: '中国国民党革命委员会会员',
    value: 'KMT_Member',
  },
  {
    label: '中国民主同盟盟员',
    value: 'DMPP_Member',
  },
  {
    label: '中国民主建国会会员',
    value: 'DPP_Member',
  },
  {
    label: '中国民主促进会会员',
    value: 'CPPCC_Member',
  },
  {
    label: '中国农工民主党党员',
    value: 'NMDP_Member',
  },
  {
    label: '中国致公党党员',
    value: 'ZGDP_Member',
  },
  {
    label: '九三学社社员',
    value: 'Jiusan_Society_Member',
  },
  {
    label: '台湾民主自治同盟盟员',
    value: 'Taiwan_Democracy_Autonomy_League_Member',
  },
  {
    label: '无党派民主人士',
    value: 'Non_Partisan_Democratic_Personages',
  },
  {
    label: '群众',
    value: 'Masses',
  },
];

/** 健康状况 */
export const HEALTH_CONDITION = [
  {
    label: '健康或良好',
    value: 'healthy_or_good',
  },
  {
    label: '一般或较弱',
    value: 'average_or_weak',
  },
  {
    label: '有慢性病',
    value: 'has_chronic_disease',
    children: [
      {
        label: '心血管病',
        value: 'cardiovascular_disease',
      },
      {
        label: '脑血管病',
        value: 'cerebrovascular_disease',
      },
      {
        label: '慢性呼吸系统病',
        value: 'chronic_respiratory_disease',
      },
      {
        label: '慢性消化系统病',
        value: 'chronic_digestive_system_disease',
      },
      {
        label: '慢性肾炎',
        value: 'chronic_nephritis',
      },
      {
        label: '结核病',
        value: 'tuberculosis',
      },
      {
        label: '糖尿病',
        value: 'diabetes_mellitus',
      },
      {
        label: '神经或精神疾病',
        value: 'neurological_or_mental_disorder',
      },
      {
        label: '癌症',
        value: 'cancer',
      },
      {
        label: '其他慢性病',
        value: 'other_chronic_diseases',
      },
    ],
  },
  {
    label: '残疾',
    value: 'disability',
    children: [
      {
        label: '视力残疾',
        value: 'visual_impairment',
      },
      {
        label: '听力残疾',
        value: 'hearing_impairment',
      },
      {
        label: '言语残疾',
        value: 'speech_impairment',
      },
      {
        label: '肢体残疾',
        value: 'limb_disability',
      },
      {
        label: '智力残疾',
        value: 'intellectual_disability',
      },
      {
        label: '精神残疾',
        value: 'mental_disability',
      },
      {
        label: '多重残疾',
        value: 'multiple_disabilities',
      },
      {
        label: '其他残疾',
        value: 'other_disabilities',
      },
    ],
  },
];

/* 户口类别 */
export const HUKOU_TYPE = [
  {
    label: '未落常住户口',
    value: 'unregistered_resident',
  },
  {
    label: '非农业家庭户口',
    value: 'non_agricultural_family_household',
  },
  {
    label: '农业家庭户口',
    value: 'agricultural_family_household',
  },
  {
    label: '非农业集体户口',
    value: 'non_agricultural_collective_household',
  },
  {
    label: '农业集体户口',
    value: 'agricultural_collective_household',
  },
  {
    label: '自理口粮户口',
    value: 'self_managed_ration_household',
  },
  {
    label: '寄住户口',
    value: 'lodging_household',
  },
  {
    label: '暂住户口',
    value: 'temporary_residence_household',
  },
  {
    label: '其他户口',
    value: 'other_household',
  },
  {
    label: '农业户口',
    value: 'agricultural_household',
  },
  {
    label: '非农业户口',
    value: 'non_agricultural_household',
  },
];
/* 婚姻状况 */
export const MARITAL_STATUS = [
  {
    label: '未婚',
    value: 'unmarried',
  },
  {
    label: '已婚',
    value: 'married',
  },
  {
    label: '初婚',
    value: 'first_marriage',
  },
  {
    label: '再婚',
    value: 'remarried',
  },
  {
    label: '复婚',
    value: 'reunion_marriage',
  },
  {
    label: '丧偶',
    value: 'widowed',
  },
  {
    label: '离婚',
    value: 'divorced',
  },
  {
    label: '未说明的婚姻状况',
    value: 'none',
  },
];
/* 最高学历 */
export const HIGHEST_EDUCATION = [
  {
    label: '研究生教育',
    value: 'postgraduate_education',
    children: [
      {
        label: '博士研究生毕业',
        value: 'doctoral_student_graduation',
      },
      {
        label: '博士研究生结业',
        value: 'doctoral_student_completion',
      },
      {
        label: '博士研究生肄业',
        value: 'doctoral_student_dropout',
      },
      {
        label: '硕士研究生毕业',
        value: 'master_student_graduation',
      },
      {
        label: '硕士研究生结业',
        value: 'master_student_completion',
      },
      {
        label: '硕士研究生肄业',
        value: 'master_student_dropout',
      },
      {
        label: '研究生班毕业',
        value: 'graduate_course_graduation',
      },
      {
        label: '研究生班结业',
        value: 'graduate_course_completion',
      },
      {
        label: '研究生班肄业',
        value: 'graduate_course_dropout',
      },
    ],
  },
  {
    label: '大学本科教育',
    value: 'university_bachelor_education',
    children: [
      {
        label: '大学本科毕业',
        value: 'bachelor_degree_graduation',
      },
      {
        label: '大学本科结业',
        value: 'bachelor_degree_completion',
      },
      {
        label: '大学本科肄业',
        value: 'bachelor_degree_dropout',
      },
      {
        label: '大学普通班毕业',
        value: 'university_regular_class_graduation',
      },
    ],
  },
  {
    label: '大学专科教育',
    value: 'university_college_education',
    children: [
      {
        label: '大学专科毕业',
        value: 'college_graduation',
      },
      {
        label: '大学专科结业',
        value: 'college_completion',
        active: true,
      },
      {
        label: '大学专科肄业',
        value: 'college_dropout',
      },
    ],
  },
  {
    label: '中等职业教育',
    value: 'secondary_vocational_education',
    children: [
      {
        label: '高等职院毕业',
        value: 'higher_vocational_college_graduation',
      },
      {
        label: '高等技师毕业',
        value: 'higher_technician_graduation',
      },
      {
        label: '中等师范学校(幼儿师范学校)毕业',
        value: 'secondary_normal_school_preschool_normal_school_graduation',
      },
      {
        label: '中等师范学校(幼儿师范学校)结业',
        value: 'secondary_normal_school_preschool_normal_school_completion',
      },
      {
        label: '中等师范学校(幼儿师范学校)肄业',
        value: 'secondary_normal_school_preschool_normal_school_dropout',
      },
      {
        label: '中等专科毕业',
        value: 'secondary_vocational_graduation',
      },
      {
        label: '中等专科结业',
        value: 'secondary_vocational_completion',
      },
      {
        label: '中等专科肄业',
        value: 'secondary_vocational_dropout',
      },
      {
        label: '职业高中毕业',
        value: 'vocational_high_school_graduation',
      },
      {
        label: '职业高中结业',
        value: 'vocational_high_school_completion',
      },
      {
        label: '职业高中肄业',
        value: 'vocational_high_school_dropout',
      },
      {
        label: '技工学校毕业',
        value: 'technical_school_graduation',
      },
      {
        label: '技工学校结业',
        value: 'technical_school_completion',
      },
      {
        label: '技工学校肄业',
        value: 'technical_school_dropout',
      },
    ],
  },
  {
    label: '普通高级中学教育',
    value: 'ordinary_high_school_education',
    children: [
      {
        label: '普通高中毕业',
        value: 'regular_high_school_graduation',
      },
      {
        label: '普通高中结业',
        value: 'regular_high_school_completion',
      },
      {
        label: '普通高中肄业',
        value: 'regular_high_school_dropout',
      },
    ],
  },
  {
    label: '高中阶段毕业以下',
    value: 'below_high_school_graduation',
    children: [
      {
        label: '初中毕业',
        value: 'junior_high_school_graduated',
      },
      {
        label: '初中肄业',
        value: 'junior_high_school_not_graduated',
      },
      {
        label: '小学毕业',
        value: 'primary_school_graduated',
      },
      {
        label: '小学肄业',
        value: 'primary_school_not_graduated',
      },
    ],
  },
  {
    label: '其他',
    value: 'other',
  },
  {
    label: '无',
    value: 'none',
  },
];

// current_post_type 现任岗位类型
export const POSITION_TYPE = [
  {
    value: '1',
    label: '专任教师',
    children: [
      {
        value: '101',
        label: '班主任',
      },
      {
        value: '102',
        label: '年级主任',
      },
      {
        value: '11',
        label: '幼儿园专任教师',
      },
      {
        value: '12',
        label: '小学专任教师',
      },
      {
        value: '13',
        label: '初中专任教师',
      },
      {
        value: '14',
        label: '高中专任教师',
      },
      {
        value: '15',
        label: '特殊教育学校专任教师',
      },
    ],
  },
  {
    value: '2',
    label: '行政人员',
    children: [
      {
        value: '21',
        label: '校(园)长',
      },
      {
        value: '22',
        label: '副校(园)长',
      },
      {
        value: '23',
        label: '书记',
      },
      {
        value: '24',
        label: '副书记',
      },
      {
        value: '25',
        label: '中层干部',
      },
      {
        value: '26',
        label: '生活管理人员',
      },
      {
        value: '29',
        label: '其他行政人员',
      },
    ],
  },
  {
    value: '3',
    label: '教辅人员',
    children: [
      {
        value: '31',
        label: '信息化工作人员',
      },
      {
        value: '32',
        label: '保健医(医生)',
      },
      {
        value: '33',
        label: '保健人员(含护士)',
      },
      {
        value: '34',
        label: '保育员',
      },
      {
        value: '35',
        label: '专职心理健康教育教师',
      },
      {
        value: '39',
        label: '其他教辅人员',
      },
    ],
  },
  {
    value: '4',
    label: '工勤人员',
    children: [
      {
        value: '4',
        label: '工勤人员',
      },
    ],
  },
  {
    value: '5',
    label: '校企人员',
    children: [
      {
        value: '51',
        label: '校办企业职工',
      },
    ],
  },
  {
    value: '60',
    label: '其他工作',
    children: [
      {
        value: '601',
        label: '外聘教师',
      },
      {
        value: '630',
        label: '培训机构教师',
      },
      {
        value: '620',
        label: '其他',
      },
    ],
  },
];

// 现任专业技术职务 current_technical_position
export const TECHNICAL_POSITION = [
  {
    label: '正高级教师',
    value: 'senior_teacher',
  },
  {
    label: '高级教师',
    value: 'high_level_teacher',
  },
  {
    label: '一级教师',
    value: 'level_one_teacher',
  },
  {
    label: '二级教师',
    value: 'level_two_teacher',
  },
  {
    label: '三级教师',
    value: 'level_three_teacher',
  },
];

// // 项目类别定义
export const PROJECT_CATEGORIES = [
  {
    value: 'competitive',
    label: '评选类',
    children: [
      {
        value: 'digital_creation',
        label: '数字创作项目',
        children: [
          {
            value: 'computer_painting',
            label: '电脑绘画',
            groups: ['小学组', '初中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
            ],
          },
          {
            value: 'electronic_newspaper',
            label: '电子板报',
            groups: ['小学组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
            ],
          },
          {
            value: 'computer_design',
            label: '电脑艺术设计（标志设计）',
            groups: ['高中组'],
            children: [
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: '3d_design',
            label: '3D创意设计',
            groups: ['小学组', '初中组', '高中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: 'micro_video',
            label: '微视频/微动漫',
            groups: ['初中组', '高中组'],
            children: [
              {
                value: '初中组',
                label: '初中组',
              },
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: 'micro_video_network',
            label: '微视频（网络素养专项）',
            groups: ['小学组', '初中组', '高中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: 'micro_video_education',
            label: '微视频（"和教育"专项）',
            groups: ['不在系统内体现'],
          },
        ],
      },
      {
        value: 'computational_thinking',
        label: '计算思维项目',
        children: [
          {
            value: 'innovation_development',
            label: '创新开发',
            groups: ['高中组'],
            children: [
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: 'creative_programming',
            label: '创意编程',
            groups: ['小学组', '初中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
            ],
          },
          {
            value: 'creative_programming_special',
            label: '创意编程（专项）',
            groups: ['小学组', '初中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    value: 'challenge',
    label: '挑战类',
    children: [
      {
        value: 'creative_programming_project',
        label: '创意智造项目',
        groups: ['小学组（四年级以上）', '初中组', '高中组'],
        children: [
          {
            value: '小学组（四年级以上）',
            label: '小学组（四年级以上）',
          },
          {
            value: '初中组',
            label: '初中组',
          },
          {
            value: '高中组',
            label: '高中组',
          },
        ],
      },
      {
        value: 'excellent_future_project',
        label: '优创未来项目',
        groups: ['小学组（四年级以上）', '初中组', '高中组'],
        children: [
          {
            value: '小学组（四年级以上）',
            label: '小学组（四年级以上）',
          },
          {
            value: '初中组',
            label: '初中组',
          },
          {
            value: '高中组',
            label: '高中组',
          },
        ],
      },
      {
        value: 'intelligent_innovation_project',
        label: '智能博物项目',
        groups: ['小学组（四年级以上）', '初中组', '高中组'],
        children: [
          {
            value: '小学组（四年级以上）',
            label: '小学组（四年级以上）',
          },
          {
            value: '初中组',
            label: '初中组',
          },
          {
            value: '高中组',
            label: '高中组',
          },
        ],
      },
      {
        value: 'intelligent_robot_humanoid',
        label: '智能机器人A类项目（双足人形或多足仿生类行走机器人）',
        groups: ['小学组', '初中组', '高中组'],
        children: [
          {
            value: '小学组',
            label: '小学组',
          },
          {
            value: '初中组',
            label: '初中组',
          },
          {
            value: '高中组',
            label: '高中组',
          },
        ],
      },
      {
        value: 'intelligent_robot_wheeled',
        label: '智能机器人B类项目（轮式或履带式行走机器人）',
        children: [
          {
            value: 'regular_group',
            label: '智能机器人B类项目（轮式或履带式行走机器人）——常规',
            groups: ['小学组', '初中组', '高中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: 'one_minute_match',
            label: '智能机器人B类项目（轮式或履带式行走机器人）——分秒必争',
            groups: ['小学组', '初中组', '高中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: 'super_level_match',
            label: '智能机器人B类项目（轮式或履带式行走机器人）——超级轨迹赛',
            groups: ['小学组', '初中组', '高中组'],
            children: [
              {
                value: '小学组',
                label: '小学组',
              },
              {
                value: '初中组',
                label: '初中组',
              },
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
        ],
      },
      {
        value: 'intelligent_robot_programmable',
        label: '智能机器人C类项目（可编程控制的飞行机器人（空中飞行器））',
        groups: ['小学组', '初中组', '高中组'],
        children: [
          {
            value: '小学组',
            label: '小学组',
          },
          {
            value: '初中组',
            label: '初中组',
          },
          {
            value: '高中组',
            label: '高中组',
          },
        ],
      },
    ],
  },
  {
    value: 'science',
    label: '科创类',
    children: [
      {
        value: 'happy_education',
        label: '乐高教育科创活动',
        children: [
          {
            value: 'fll_youth',
            label: 'FLL青少年机器人挑战活动',
            groups: ['小学组（四年级以上）', '初中组', '高中组'],
            children: [
              {
                value: '小学组（四年级以上）',
                label: '小学组（四年级以上）',
              },
              {
                value: '初中组',
                label: '初中组',
              },
              {
                value: '高中组',
                label: '高中组',
              },
            ],
          },
          {
            value: 'fll_junior',
            label: 'FLL少年探索科创活动',
            groups: ['小学组（1-3年级）'],
            children: [
              {
                value: '小学组（1-3年级）',
                label: '小学组（1-3年级）',
              },
            ],
          },
        ],
      },
      {
        value: 'ava_star',
        label: 'AVA-STAR深蓝行动',
        groups: ['小学组', '初中组', '高中组'],
        children: [
          {
            value: '小学组',
            label: '小学组',
          },
          {
            value: '初中组',
            label: '初中组',
          },
          {
            value: '高中组',
            label: '高中组',
          },
        ],
      },
      {
        value: 'excellent_intelligence',
        label: '优必选超能行动项目',
        groups: ['小学组', '中学组'],
        children: [
          {
            value: '小学组',
            label: '小学组',
          },
          {
            value: '中学组',
            label: '中学组',
          },
        ],
      },
    ],
  },
  {
    value: '竞赛类',
    label: '竞赛类',
    children: [
      {
        value: 'competition_type',
        label: '竞赛类',
        groups: [],
      },
    ],
  },
  {
    value: 'other',
    label: '其他',
    children: [
      {
        value: 'other',
        label: '其他',
        groups: [],
      },
    ],
  },
];

// 组别
export const GROUP = [
  {
    value: '小学组（一至三年级）',
    label: '小学组（一至三年级）',
  },
  {
    value: '小学组（四年级以上）',
    label: '小学组（四年级以上）',
  },
  {
    value: '小学组',
    label: '小学组',
  },

  {
    value: '初中组',
    label: '初中组',
  },
  {
    value: '高中组',
    label: '高中组',
  },
];

// 职务
export const POSITION = [
  {
    value: '教师岗位',
    label: '教师岗位',
    children: [
      {
        value: '专业技术岗位一级',
        label: '专业技术岗位一级',
      },
      {
        value: '专业技术岗位二级',
        label: '专业技术岗位二级',
      },
      {
        value: '专业技术岗位三级',
        label: '专业技术岗位三级',
      },
      {
        value: '专业技术岗位四级',
        label: '专业技术岗位四级',
      },
      {
        value: '专业技术岗位五级',
        label: '专业技术岗位五级',
      },
      {
        value: '专业技术岗位六级',
        label: '专业技术岗位六级',
      },
      {
        value: '专业技术岗位七级',
        label: '专业技术岗位七级',
      },
      {
        value: '专业技术岗位八级',
        label: '专业技术岗位八级',
      },
      {
        value: '专业技术岗位九级',
        label: '专业技术岗位九级',
      },
      {
        value: '专业技术岗位十级',
        label: '专业技术岗位十级',
      },
      {
        value: '专业技术岗位十一级',
        label: '专业技术岗位十一级',
      },
      {
        value: '专业技术岗位十二级',
        label: '专业技术岗位十二级',
      },
      {
        value: '专业技术岗位十三级',
        label: '专业技术岗位十三级',
      },
    ],
  },
  {
    value: '其他专业技术岗位',
    label: '其他专业技术岗位',
    children: [
      {
        value: '专业技术岗位一级',
        label: '专业技术岗位一级',
      },
      {
        value: '专业技术岗位二级',
        label: '专业技术岗位二级',
      },
      {
        value: '专业技术岗位三级',
        label: '专业技术岗位三级',
      },
      {
        value: '专业技术岗位四级',
        label: '专业技术岗位四级',
      },
      {
        value: '专业技术岗位五级',
        label: '专业技术岗位五级',
      },
      {
        value: '专业技术岗位六级',
        label: '专业技术岗位六级',
      },
      {
        value: '专业技术岗位七级',
        label: '专业技术岗位七级',
      },
      {
        value: '专业技术岗位八级',
        label: '专业技术岗位八级',
      },
      {
        value: '专业技术岗位九级',
        label: '专业技术岗位九级',
      },
      {
        value: '专业技术岗位十级',
        label: '专业技术岗位十级',
      },
      {
        value: '专业技术岗位十一级',
        label: '专业技术岗位十一级',
      },
      {
        value: '专业技术岗位十二级',
        label: '专业技术岗位十二级',
      },
      {
        value: '专业技术岗位十三级',
        label: '专业技术岗位十三级',
      },
    ],
  },
  {
    value: '管理岗位',
    label: '管理岗位',
    children: [
      {
        value: '管理岗位一级',
        label: '管理岗位一级',
      },
      {
        value: '管理岗位二级',
        label: '管理岗位二级',
      },
      {
        value: '管理岗位三级',
        label: '管理岗位三级',
      },
      {
        value: '管理岗位四级',
        label: '管理岗位四级',
      },
      {
        value: '管理岗位五级',
        label: '管理岗位五级',
      },
      {
        value: '管理岗位六级',
        label: '管理岗位六级',
      },
      {
        value: '管理岗位七级',
        label: '管理岗位七级',
      },
      {
        value: '管理岗位八级',
        label: '管理岗位八级',
      },
      {
        value: '管理岗位九级',
        label: '管理岗位九级',
      },
      {
        value: '管理岗位十级',
        label: '管理岗位十级',
      },
      {
        value: '无',
        label: '无',
      },
    ],
  },
  {
    value: '工勤技能岗位',
    label: '工勤技能岗位',
    children: [
      {
        value: '工勤技能岗位一级',
        label: '工勤技能岗位一级',
      },
      {
        value: '工勤技能岗位二级',
        label: '工勤技能岗位二级',
      },
      {
        value: '工勤技能岗位三级',
        label: '工勤技能岗位三级',
      },
      {
        value: '工勤技能岗位四级',
        label: '工勤技能岗位四级',
      },
      {
        value: '工勤技能岗位五级',
        label: '工勤技能岗位五级',
      },
      {
        value: '无',
        label: '无',
      },
    ],
  },
  {
    value: '普通工',
    label: '普通工',
  },
  {
    value: '未评(试用期)',
    label: '未评(试用期)',
  },
  {
    value: '未评(其他)',
    label: '未评(其他)',
  },
];

// 职称
export const TITLE = [
  {
    value: '正高级教师',
    label: '正高级教师',
  },
  {
    value: '高级教师',
    label: '高级教师',
  },
  {
    value: '一级教师',
    label: '一级教师',
  },
  {
    value: '二级教师',
    label: '二级教师',
  },
  {
    value: '三级教师',
    label: '三级教师',
  },
];

// 赛事状态
export const COMPETITION_STATUS = [
  {
    value: '1',
    label: '未开始',
  },
  {
    value: '2',
    label: '进行中',
  },
  {
    value: '3',
    label: '已结束',
  },
];

/** 证件类型 */
export const IDENTITY_TYPE = [
  { label: '居民身份证', value: '居民身份证' },
  { label: '军官证', value: '军官证' },
  { label: '士兵证', value: '士兵证' },
  { label: '文职干部证', value: '文职干部证' },
  { label: '部队离退休证', value: '部队离退休证' },
  { label: '香港特区护照/身份证明', value: '香港特区护照/身份证明' },
  { label: '澳门特区护照/身份证明', value: '澳门特区护照/身份证明' },
  { label: '台湾居民来往大陆通行证', value: '台湾居民来往大陆通行证' },
  { label: '境外永久居住证', value: '境外永久居住证' },
  { label: '护照', value: '护照' },
  { label: '出生证明', value: '出生证明' },
  { label: '户口薄', value: '户口薄' },
  { label: '其他', value: '其他' },
];

// 身份
export const IDENTITY = [
  { label: '运动员', value: '运动员' },
  { label: '领队', value: '领队' },
  { label: '教练员', value: '教练员' },
  { label: '队医', value: '队医' },
  { label: '工作人员', value: '工作人员' },
];
// 所属队伍
export const ObeyTeam = [
  { label: '全部', value: '全部' },
  { label: '男队', value: '男队' },
  { label: '女队', value: '女队' },
];

// 评审状态
export const AUDIT_STATUS = {
  '0': '待审核',
  '1': '通过',
  '2': '驳回',
};

// 审核状态
export const AUDIT_STATUS_MAP = {
  待审核: '0  ',
  通过: '1',
  驳回: '2',
};

// 赛事状态
export const COMPETITION_STATUS_MAP = {
  '0': '未开始',
  '1': '进行中',
  '2': '已结束',
};

// 裁判身份
export const JUDGE_ROLE = [
  { label: '裁判员', value: '裁判员' },
  { label: '副裁判长', value: '副裁判长' },
  { label: '裁判长', value: '裁判长' },
];

// 区域代码
export const DISTRICT_AREA_CODE = [
  {
    code: '210102',
    name: '和平区',
  },
  {
    code: '210103',
    name: '沈河区',
  },
  {
    code: '210104',
    name: '大东区',
  },
  {
    code: '210105',
    name: '皇姑区',
  },
  {
    code: '210106',
    name: '铁西区',
  },
  {
    code: '210111',
    name: '苏家屯区',
  },
  {
    code: '210112',
    name: '浑南区',
  },
  {
    code: '210113',
    name: '沈北新区',
  },
  {
    code: '210114',
    name: '于洪区',
  },
  {
    code: '210115',
    name: '辽中区',
  },
  {
    code: '210123',
    name: '康平县',
  },
  {
    code: '210124',
    name: '法库县',
  },
  {
    code: '210181',
    name: '新民市',
  },
];

// 场地枚举
export const VENUE_ENUM = [
  { label: '综合性体育场馆', value: '综合性体育场馆' },
  { label: '训练基地社区服务中心', value: '训练基地社区服务中心' },
  { label: '公共文化广场', value: '公共文化广场' },
  { label: '学校体育场地', value: '学校体育场地' },
  { label: '田径类场馆', value: '田径类场馆' },
  { label: '水上运动场馆', value: '水上运动场馆' },
  { label: '球类运动场馆', value: '球类运动场馆' },
  { label: '冰上运动场馆', value: '冰上运动场馆' },
  { label: '户外场地', value: '户外场地' },
  { label: '临时搭建场地', value: '临时搭建场地' },
  { label: '其他', value: '其他' },
];

export const PROJECT_CONFIG = [
  {
    label: '评选类',
    value: '评选类',
    children: [],
  },
  {
    label: '挑战类',
    value: '挑战类',
    children: [],
  },
  {
    label: '科创类',
    value: '科创类',
    children: [],
  },
  {
    label: '竞赛类',
    value: '竞赛类',
    children: [],
  },
];

// 组别
export const GROUP_TYPE = [
  { label: '小学组', value: '小学组' },
  { value: '小学组（一至三年级）', label: '小学组（一至三年级）' },
  { value: '小学组（四年级以上）', label: '小学组（四年级以上）' },
  { label: '初中组', value: '初中组' },
  { label: '高中组', value: '高中组' },
];
