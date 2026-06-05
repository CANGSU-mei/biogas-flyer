import Footer from "@/components/Footer";

export const metadata = {
  title: "关于 - 沼液还田科普站",
  description: "华中农业大学土壤健康与绿色农业团队产学研合作平台",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero 区域优化：增加微妙的渐变与光影效果 */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1E3A5F] via-[#244673] to-[#2E5A8F] text-white">
        {/* 背景装饰元素 */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#C4880C]/10 blur-3xl" />
        
        <div className="relative mx-auto max-w-5xl px-6 py-20 text-center md:py-24">
          <div className="mx-auto mb-6 h-1 w-12 rounded-full bg-[#C4880C] shadow-[0_0_10px_rgba(196,136,12,0.5)]" />
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">关于我们</h1>
          <p className="mt-4 text-lg font-medium text-blue-100/80 md:text-xl">
            科学还田 <span className="mx-2 opacity-50">·</span> 绿色循环 <span className="mx-2 opacity-50">·</span> 乡村振兴
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
        
        {/* 1. 科研团队介绍 */}
        <section className="mb-20">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">华中农业大学土壤健康与绿色农业团队</h2>
            <div className="mt-2 h-1 w-16 bg-[#1E3A5F] md:mx-0 mx-auto rounded-full dark:bg-blue-400" />
          </div>
          
          <div className="grid gap-10 md:grid-cols-5">
            <div className="md:col-span-3 space-y-5 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              <p>
                依托华中农业大学资源与环境学院，我们长期深耕土壤肥力、作物营养与农业废弃物资源化利用领域。在沼液还田、有机肥替代化肥等方向积累了丰富的实验室科研成果与大田实践经验。
              </p>
              <p>
                为打通科研落地的“最后一公里”，团队与产业一线深度融合，联合共建<strong>“沼液还田技术指导体系”</strong>。我们致力于攻关果木及农田的生态消纳难题，真正实现“养殖—沼气—沼液—种植”的绿色闭环循环。
              </p>
            </div>
            
            <div className="md:col-span-2 grid grid-cols-2 gap-4">
              {[
                { num: "15+", label: "年深耕研究" },
                { num: "50+", label: "篇核心论文" },
                { num: "30+", label: "示范田基地" },
                { num: "100%", label: "致力于转化" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A5F]/30 hover:shadow-md dark:border-gray-800 dark:bg-gray-800/50"
                >
                  <div className="text-3xl font-black text-[#1E3A5F] transition-colors group-hover:text-[#C4880C] dark:text-blue-400">
                    {item.num}
                  </div>
                  <div className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 产学研连接视觉元素 */}
        <div className="my-16 flex items-center justify-center space-x-4 opacity-50">
          <div className="h-px w-16 bg-gray-300 dark:bg-gray-600"></div>
          <span className="text-sm font-semibold tracking-widest text-gray-400 uppercase">产学研战略合作</span>
          <div className="h-px w-16 bg-gray-300 dark:bg-gray-600"></div>
        </div>

        {/* 2. 技术合作方（突出硬实力与数据） */}
        <section className="mb-20">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">产业化基地与合作方</h2>
            <div className="mt-2 h-1 w-16 bg-[#C4880C] md:mx-0 mx-auto rounded-full" />
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <div className="border-b border-gray-100 bg-gray-50/50 px-8 py-6 dark:border-gray-700 dark:bg-gray-800/80 md:flex md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#1E3A5F] dark:text-white">
                  湖北长投双新环保科技有限公司
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">成立于 2020 年 | 湖北省农业废弃物资源化利用国有重点企业</p>
              </div>
              <div className="mt-4 md:mt-0">
                <span className="inline-flex items-center rounded-full bg-[#1E3A5F]/10 px-4 py-1.5 text-sm font-semibold text-[#1E3A5F] dark:bg-blue-900/30 dark:text-blue-300">
                  国有控股企业</span>
              </div>
            </div>
            
            <div className="p-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-4 text-gray-600 dark:text-gray-300">
                  <p>
                    公司投资 <strong>1.05亿元</strong> 运营“老河口市农林生物质制气及发电项目”，引进德国连续厌氧发酵工艺，年处理农业废弃物达 <strong>9.52万吨</strong>。
                  </p>
                  <p>
                    作为团队的深度战略合作伙伴，公司已稳定运营沼液还田板块超 2 年。通过将发酵后的沼液转化为高效液态有机肥，就近服务 <strong>老河口市洪山嘴地区（桃园、梨园、果园）</strong> 的典型消纳场景，充分验证了沼液还田的实用性与高经济价值。
                  </p>
                  <p className="text-sm">
                    目前已与 <strong>7家</strong> 大型客户签订长期消纳合同，正强力推动从“能源输出”向“农业服务延伸”的绿色农业碳减排关键布局。
                  </p>
                </div>

                {/* 核心数据看板 */}
                <div className="flex flex-col justify-center space-y-4 rounded-xl bg-gradient-to-br from-blue-50 to-white p-6 border border-blue-100 dark:from-gray-900 dark:to-gray-800 dark:border-gray-700">
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider dark:text-gray-400 mb-2">沼液消纳核心业务数据</h4>
                  <div className="flex items-center justify-between border-b border-blue-100/50 pb-4 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-300 font-medium">2025年 累计消纳量</span>
                    <span className="text-2xl font-black text-gray-800 dark:text-gray-100">21,147 <span className="text-sm font-normal text-gray-500">吨</span></span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[#1E3A5F] dark:text-blue-300 font-bold">2026年 1-5月消纳量</span>
                    <span className="text-3xl font-black text-[#C4880C]">20,600 <span className="text-sm font-normal text-gray-500">吨</span></span>
                  </div>
                  <div className="mt-2 text-xs text-right text-green-600 dark:text-green-400 font-medium flex items-center justify-end">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                    增长势头强劲
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 联系方式（UI重构：增加图标） */}
        <section>
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">联系我们</h2>
            <div className="mt-2 h-1 w-16 bg-[#1E3A5F] md:mx-0 mx-auto rounded-full dark:bg-blue-400" />
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* 邮箱 */}
            <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 inline-flex rounded-lg bg-blue-50 p-3 text-[#1E3A5F] dark:bg-blue-900/30 dark:text-blue-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">科研合作邮箱</div>
              <a href="mailto:slurry@hzau.edu.cn" className="mt-1 block text-sm font-medium text-[#1E3A5F] hover:underline dark:text-blue-300">
                slurry@hzau.edu.cn
              </a>
            </div>

            {/* 电话 */}
            <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 inline-flex rounded-lg bg-green-50 p-3 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">联系电话</div>
              <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                027-8728-XXXX
              </div>
            </div>

            {/* 地址 */}
            <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 inline-flex rounded-lg bg-orange-50 p-3 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">团队驻地</div>
              <div className="mt-1 text-sm text-gray-600 leading-relaxed dark:text-gray-400">
                武汉市洪山区华中农业大学资源与环境学院
              </div>
            </div>

            {/* 网站 */}
            <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 inline-flex rounded-lg bg-purple-50 p-3 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">官方平台</div>
              <a href="https://biogas.bio-spring.top" target="_blank" rel="noreferrer" className="mt-1 block text-sm font-medium text-[#1E3A5F] hover:underline dark:text-blue-300">
                biogas.bio-spring.top
              </a>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}