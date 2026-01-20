// 预设词库：主题 -> 词汇列表
// 每个词汇格式：{ pinyin: "拼音", hanzi: "汉字" }

export interface VocabWord {
  pinyin: string;
  hanzi: string;
}

export interface ThemeVocabulary {
  core: VocabWord[]; // 核心角色与设施
  items: VocabWord[]; // 常见物品/工具
  environment: VocabWord[]; // 环境与装饰
}

// 预设主题词库
export const vocabularyDatabase: Record<string, ThemeVocabulary> = {
  超市: {
    core: [
      { pinyin: "shōu yín yuán", hanzi: "收银员" },
      { pinyin: "huò jià", hanzi: "货架" },
      { pinyin: "gòu wù chē", hanzi: "购物车" },
      { pinyin: "shōu yín tái", hanzi: "收银台" },
    ],
    items: [
      { pinyin: "píng guǒ", hanzi: "苹果" },
      { pinyin: "niú nǎi", hanzi: "牛奶" },
      { pinyin: "miàn bāo", hanzi: "面包" },
      { pinyin: "jī dàn", hanzi: "鸡蛋" },
      { pinyin: "shū cài", hanzi: "蔬菜" },
      { pinyin: "yǐn liào", hanzi: "饮料" },
      { pinyin: "líng shí", hanzi: "零食" },
    ],
    environment: [
      { pinyin: "chū kǒu", hanzi: "出口" },
      { pinyin: "rù kǒu", hanzi: "入口" },
      { pinyin: "jià gé biāo", hanzi: "价格标" },
      { pinyin: "guǎng gào pái", hanzi: "广告牌" },
    ],
  },
  医院: {
    core: [
      { pinyin: "yī shēng", hanzi: "医生" },
      { pinyin: "hù shi", hanzi: "护士" },
      { pinyin: "bìng chuáng", hanzi: "病床" },
      { pinyin: "jiù hù chē", hanzi: "救护车" },
    ],
    items: [
      { pinyin: "tīng zhěn qì", hanzi: "听诊器" },
      { pinyin: "zhù shè qì", hanzi: "注射器" },
      { pinyin: "yào piàn", hanzi: "药片" },
      { pinyin: "bēng dài", hanzi: "绷带" },
      { pinyin: "wēn dù jì", hanzi: "温度计" },
      { pinyin: "kǒu zhào", hanzi: "口罩" },
    ],
    environment: [
      { pinyin: "guà hào chù", hanzi: "挂号处" },
      { pinyin: "yào fáng", hanzi: "药房" },
      { pinyin: "zhěn shì", hanzi: "诊室" },
      { pinyin: "hòu zhěn qū", hanzi: "候诊区" },
    ],
  },
  公园: {
    core: [
      { pinyin: "huá tī", hanzi: "滑梯" },
      { pinyin: "qiū qiān", hanzi: "秋千" },
      { pinyin: "shā kēng", hanzi: "沙坑" },
      { pinyin: "pēn quán", hanzi: "喷泉" },
    ],
    items: [
      { pinyin: "fēng zheng", hanzi: "风筝" },
      { pinyin: "pí qiú", hanzi: "皮球" },
      { pinyin: "zì xíng chē", hanzi: "自行车" },
      { pinyin: "huá bǎn", hanzi: "滑板" },
      { pinyin: "yǔ sǎn", hanzi: "雨伞" },
      { pinyin: "shuǐ hú", hanzi: "水壶" },
    ],
    environment: [
      { pinyin: "cǎo dì", hanzi: "草地" },
      { pinyin: "shù mù", hanzi: "树木" },
      { pinyin: "xiǎo lù", hanzi: "小路" },
      { pinyin: "cháng yǐ", hanzi: "长椅" },
      { pinyin: "huā duǒ", hanzi: "花朵" },
    ],
  },
  厨房: {
    core: [
      { pinyin: "chú shī", hanzi: "厨师" },
      { pinyin: "zào tái", hanzi: "灶台" },
      { pinyin: "bīng xiāng", hanzi: "冰箱" },
      { pinyin: "xǐ wǎn chí", hanzi: "洗碗池" },
    ],
    items: [
      { pinyin: "guō", hanzi: "锅" },
      { pinyin: "wǎn", hanzi: "碗" },
      { pinyin: "kuài zi", hanzi: "筷子" },
      { pinyin: "sháo zi", hanzi: "勺子" },
      { pinyin: "dāo", hanzi: "刀" },
      { pinyin: "àn bǎn", hanzi: "案板" },
    ],
    environment: [
      { pinyin: "chú guì", hanzi: "橱柜" },
      { pinyin: "yóu yān jī", hanzi: "油烟机" },
      { pinyin: "wēi bō lú", hanzi: "微波炉" },
      { pinyin: "diàn fàn guō", hanzi: "电饭锅" },
    ],
  },
  学校: {
    core: [
      { pinyin: "lǎo shī", hanzi: "老师" },
      { pinyin: "xué sheng", hanzi: "学生" },
      { pinyin: "hēi bǎn", hanzi: "黑板" },
      { pinyin: "kè zhuō", hanzi: "课桌" },
    ],
    items: [
      { pinyin: "shū bāo", hanzi: "书包" },
      { pinyin: "qiān bǐ", hanzi: "铅笔" },
      { pinyin: "xiàng pí", hanzi: "橡皮" },
      { pinyin: "chǐ zi", hanzi: "尺子" },
      { pinyin: "kè běn", hanzi: "课本" },
      { pinyin: "zuò yè běn", hanzi: "作业本" },
    ],
    environment: [
      { pinyin: "jiào shì", hanzi: "教室" },
      { pinyin: "cāo chǎng", hanzi: "操场" },
      { pinyin: "tú shū guǎn", hanzi: "图书馆" },
      { pinyin: "guó qí", hanzi: "国旗" },
    ],
  },
  动物园: {
    core: [
      { pinyin: "dà xiàng", hanzi: "大象" },
      { pinyin: "shī zi", hanzi: "狮子" },
      { pinyin: "lǎo hǔ", hanzi: "老虎" },
      { pinyin: "cháng jǐng lù", hanzi: "长颈鹿" },
    ],
    items: [
      { pinyin: "hóu zi", hanzi: "猴子" },
      { pinyin: "xióng māo", hanzi: "熊猫" },
      { pinyin: "bān mǎ", hanzi: "斑马" },
      { pinyin: "kǒng què", hanzi: "孔雀" },
      { pinyin: "hé mǎ", hanzi: "河马" },
      { pinyin: "è yú", hanzi: "鳄鱼" },
    ],
    environment: [
      { pinyin: "lóng zi", hanzi: "笼子" },
      { pinyin: "chí táng", hanzi: "池塘" },
      { pinyin: "zhǐ shì pái", hanzi: "指示牌" },
      { pinyin: "guān zhòng", hanzi: "观众" },
    ],
  },
  海滩: {
    core: [
      { pinyin: "dà hǎi", hanzi: "大海" },
      { pinyin: "shā tān", hanzi: "沙滩" },
      { pinyin: "hǎi làng", hanzi: "海浪" },
      { pinyin: "jiù shēng yuán", hanzi: "救生员" },
    ],
    items: [
      { pinyin: "yǒng yī", hanzi: "泳衣" },
      { pinyin: "yóu yǒng quān", hanzi: "游泳圈" },
      { pinyin: "shā chǎn", hanzi: "沙铲" },
      { pinyin: "shuǐ tǒng", hanzi: "水桶" },
      { pinyin: "tài yáng jìng", hanzi: "太阳镜" },
      { pinyin: "fáng shài shuāng", hanzi: "防晒霜" },
    ],
    environment: [
      { pinyin: "yáng sǎn", hanzi: "阳伞" },
      { pinyin: "bèi ké", hanzi: "贝壳" },
      { pinyin: "hǎi xīng", hanzi: "海星" },
      { pinyin: "yē zi shù", hanzi: "椰子树" },
    ],
  },
  农场: {
    core: [
      { pinyin: "nóng mín", hanzi: "农民" },
      { pinyin: "tuō lā jī", hanzi: "拖拉机" },
      { pinyin: "gǔ cāng", hanzi: "谷仓" },
      { pinyin: "nóng tián", hanzi: "农田" },
    ],
    items: [
      { pinyin: "mǔ jī", hanzi: "母鸡" },
      { pinyin: "nǎi niú", hanzi: "奶牛" },
      { pinyin: "xiǎo zhū", hanzi: "小猪" },
      { pinyin: "miàn yáng", hanzi: "绵羊" },
      { pinyin: "xiǎo gǒu", hanzi: "小狗" },
      { pinyin: "yā zi", hanzi: "鸭子" },
    ],
    environment: [
      { pinyin: "dào cǎo", hanzi: "稻草" },
      { pinyin: "zhà lan", hanzi: "栅栏" },
      { pinyin: "shuǐ jǐng", hanzi: "水井" },
      { pinyin: "fēng chē", hanzi: "风车" },
    ],
  },
};

// 获取主题词汇，如果主题不存在则返回默认词汇
export function getVocabulary(theme: string): ThemeVocabulary {
  // 精确匹配
  if (vocabularyDatabase[theme]) {
    return vocabularyDatabase[theme];
  }

  // 模糊匹配：检查主题是否包含某个关键词
  for (const key of Object.keys(vocabularyDatabase)) {
    if (theme.includes(key) || key.includes(theme)) {
      return vocabularyDatabase[key];
    }
  }

  // 返回默认词汇（超市）
  return vocabularyDatabase["超市"];
}

// 获取所有可用主题
export function getAvailableThemes(): string[] {
  return Object.keys(vocabularyDatabase);
}
