// Reference content for the valve app.
//
// Every page is a list of sections. Section kinds:
//   grade   — severity table. cols = column headings, tones = colour of each
//             column (normal | mild | moderate | severe | none), rows = arrays
//             of cells; a row given as { group: '...' } is a sub-heading.
//   methods — how to measure: items of { name, tags, text }.
//   formula — items of { name, formula, text }.
//   list    — bullet list; tone 'caveat' renders it as a warning box.
//   compare — guideline differences: rows of [guideline, text].
//   table   — plain table: cols + rows, no severity colours.
// Text is authored here (not user input) and may contain simple HTML.
window.VALVE_DATA = (() => {
  const SEV3 = ['輕度', '中度', '重度'];
  const TONE3 = ['mild', 'moderate', 'severe'];

  const groups = [
    { id: 'stenosis', name: '瓣膜狹窄', en: 'Stenosis', pages: ['as', 'ms', 'ts', 'ps'] },
    { id: 'regurg', name: '瓣膜逆流', en: 'Regurgitation', pages: ['ar', 'mr', 'tr', 'pr'] },
    { id: 'more', name: '公式與特殊情況', en: 'Reference', pages: ['formulas', 'lfas', 'prosthetic'] },
  ];

  const pages = {};

  // ===================================================================
  // AS
  // ===================================================================
  pages.as = {
    code: 'AS',
    name: '主動脈瓣狹窄',
    en: 'Aortic stenosis',
    source: 'ASE/EACVI 2017（Baumgartner）',
    summary: '先看 Vmax 與 mean PG，再用連續方程式算 AVA；數值不一致時先排除量測誤差，再看流量（SVi）。',
    sections: [
      {
        kind: 'grade',
        title: '嚴重度分級',
        cols: SEV3,
        tones: TONE3,
        rows: [
          ['Peak velocity（Vmax）', '2.6–2.9 m/s', '3.0–3.9 m/s', '≥ 4.0 m/s'],
          ['Mean gradient', '&lt; 20 mmHg', '20–39 mmHg', '≥ 40 mmHg'],
          ['AVA', '&gt; 1.5 cm²', '1.0–1.5 cm²', '&lt; 1.0 cm²'],
          ['AVAi（AVA / BSA）', '&gt; 0.85 cm²/m²', '0.60–0.85 cm²/m²', '&lt; 0.6 cm²/m²'],
          ['Velocity ratio（DVI）', '&gt; 0.50', '0.25–0.50', '&lt; 0.25'],
        ],
        note: 'Vmax ≤ 2.5 m/s 但瓣膜增厚、鈣化 → <b>aortic sclerosis</b>。ACC/AHA 2020 另定義 <b>very severe AS</b>：Vmax ≥ 5 m/s 或 mean PG ≥ 60 mmHg。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: 'Vmax・Mean PG',
            tags: ['CW', 'A5C／A3C', '右胸骨旁', '胸骨上', '肋下'],
            text: '<b>一定要多切面</b>找最高流速：心尖五腔／三腔、右胸骨旁（病人右側臥）、胸骨上窩、肋下。可用無影像的 Pedoff（pencil）探頭。取外緣清晰、最高的波形，沿外緣描出 VTI 即得 mean PG。竇性心律平均 3 拍，AF 平均 ≥ 5 拍，避開早期收縮後的那一拍。報告中註明最高值來自哪個切面。',
          },
          {
            name: 'LVOT 直徑',
            tags: ['2D', 'PLAX zoom', '收縮中期'],
            text: '放大 PLAX，收縮中期量<b>內緣到內緣</b>，垂直 LVOT 長軸。可在瓣環（瓣葉附著點）或瓣膜下 0.5–1.0 cm 量，但<b>位置要和 PW 取樣處一致</b>。直徑誤差會被平方放大，是 AVA 誤差最大來源；橢圓形 LVOT 會低估面積，有疑慮時用 3D／CT。',
          },
          {
            name: 'LVOT VTI',
            tags: ['PW', 'A5C／A3C'],
            text: '取樣容積放在瓣膜下方約 0.5–1.0 cm、血流仍為層流處：波形平滑、窄頻、可見清楚的瓣膜關閉音。若出現頻譜增寬或 aliasing，表示太靠近狹窄處，往 LV 方向後退。',
          },
          {
            name: 'AVA（連續方程式）',
            tags: ['計算'],
            text: 'AVA = CSA<sub>LVOT</sub> × VTI<sub>LVOT</sub> / VTI<sub>AV</sub>，CSA<sub>LVOT</sub> = π × (D/2)²。也可用峰值流速代替 VTI（較簡便，數值相近）。',
          },
          {
            name: 'DVI（Velocity ratio）',
            tags: ['計算'],
            text: 'DVI = VTI<sub>LVOT</sub> / VTI<sub>AV</sub>（或 V<sub>LVOT</sub> / V<sub>AV</sub>）。不需 LVOT 直徑，可避開最大誤差來源；適合追蹤與人工瓣膜評估。',
          },
          {
            name: 'SVi（判斷是否 low flow）',
            tags: ['計算'],
            text: 'SV = CSA<sub>LVOT</sub> × VTI<sub>LVOT</sub>，SVi = SV / BSA；<b>SVi &lt; 35 mL/m²</b> 為低流量，梯度會被低估 → 見「AS 特殊情況」。',
          },
          {
            name: 'Planimetry',
            tags: ['2D／3D', 'PSAX', 'TEE'],
            text: '在瓣葉尖端描出收縮期最小開口。鈣化嚴重時陰影干擾大，只作為輔助，不建議單獨使用。',
          },
          {
            name: '輔助評估',
            tags: ['2D'],
            text: '瓣膜型態（三葉／二葉、鈣化程度與活動度）、LV 肥厚、LVEF、GLS、升主動脈直徑（二葉瓣要量 sinus、STJ、升主動脈）。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '<b>角度不對齊會低估</b>流速；只用心尖切面最常低估。',
          '<b>把 MR 噴流誤認為 AS</b>：MR 從等容收縮期開始、持續到等容舒張期，持續時間較長、流速常 5–6 m/s；調整取樣方向確認。',
          'HOCM／SAM 的動態 LVOT 阻塞：波形為<b>晚期達峰的匕首狀</b>，與 AS 的圓弧形不同；另需排除主動脈瓣下膜（subaortic membrane）。',
          '高流量狀態（嚴重 AR、貧血、甲亢、發燒、洗腎瘻管）→ 梯度偏高但 AVA 只是中度。',
          '高血壓會讓梯度偏低；最好在血壓控制後量測並記錄血壓。',
          '升主動脈細小（STJ &lt; 3.0 cm）時有 <b>pressure recovery</b>，超音波梯度會高於導管值。',
          'AVAi 在肥胖者會高估嚴重度，BMI 高時不建議只看 AVAi。',
        ],
      },
      {
        kind: 'compare',
        title: '指引差異',
        rows: [
          ['ASE/EACVI 2017', '輕度 2.6–2.9 m/s、中度 3.0–3.9 m/s、重度 ≥ 4.0 m/s；重度 AVA &lt; 1.0 cm²。'],
          ['ACC/AHA 2020', '以 Stage 分期：B（進展中）Vmax 2.0–3.9 m/s；C/D 重度 Vmax ≥ 4 m/s 或 mean PG ≥ 40 mmHg；very severe Vmax ≥ 5 m/s 或 mean PG ≥ 60 mmHg。D2／D3 為低流量低梯度。'],
          ['ESC/EACTS 2021', '重度切點與 ASE 相同（AVA &lt; 1.0 cm²、AVAi &lt; 0.6 cm²/m²、mean PG ≥ 40、Vmax ≥ 4.0）；低流量時以 CT 鈣化分數輔助。'],
        ],
      },
    ],
  };

  // ===================================================================
  // MS
  // ===================================================================
  pages.ms = {
    code: 'MS',
    name: '二尖瓣狹窄',
    en: 'Mitral stenosis',
    source: 'ASE/EAE 2009（Baumgartner）',
    summary: 'MVA 是分級主軸：planimetry 為參考標準，PHT 次之；mean PG 受心跳與流量影響，只當輔助。',
    sections: [
      {
        kind: 'grade',
        title: '嚴重度分級',
        cols: SEV3,
        tones: TONE3,
        rows: [
          ['MVA（主要指標）', '&gt; 1.5 cm²', '1.0–1.5 cm²', '&lt; 1.0 cm²'],
          ['Mean gradient（輔助）', '&lt; 5 mmHg', '5–10 mmHg', '&gt; 10 mmHg'],
          ['PASP（輔助）', '&lt; 30 mmHg', '30–50 mmHg', '&gt; 50 mmHg'],
        ],
        note: 'Mean PG 的切點適用於心跳 60–80 bpm 的竇性心律。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: 'Planimetry（參考標準）',
            tags: ['2D／3D', 'PSAX', '舒張中期'],
            text: '在 PSAX 從心尖往基部掃，找到<b>瓣葉尖端</b>的最小開口，舒張中期凍結；gain 調到剛好能看清完整輪廓，沿黑白交界的內緣描出開口面積。3D 引導可確保切在最窄處。PMC 術後也適用。',
          },
          {
            name: 'Pressure half-time（PHT）',
            tags: ['CW', 'A4C'],
            text: 'CW 量二尖瓣流入血流，沿 E 波下降斜率測 PHT；<b>MVA = 220 / PHT</b>。若下降段呈雙斜率（前段陡、後段緩），取<b>舒張中期較緩的斜率</b>。AF 時避免過短的 RR 間距。',
          },
          {
            name: 'Mean gradient',
            tags: ['CW', 'A4C'],
            text: '用彩色都卜勒對準血流方向，CW 沿外緣描出波形。<b>報告一定要附上心跳</b>；AF 平均 5 拍，選接近正常的 RR 間距。',
          },
          {
            name: '連續方程式',
            tags: ['計算'],
            text: 'MVA = CSA<sub>LVOT</sub> × VTI<sub>LVOT</sub> / VTI<sub>MV</sub>（VTI<sub>MV</sub> 用 CW）。有明顯 MR 或 AR 時不適用。',
          },
          {
            name: 'PISA 法',
            tags: ['Color', 'CW', 'A4C'],
            text: 'MVA = 2πr² × V<sub>aliasing</sub> / V<sub>peak MV</sub> × (α / 180)；α 為二尖瓣葉在心房側形成的漏斗夾角。技術要求高，多用於其他方法不一致時。',
          },
          {
            name: 'PASP',
            tags: ['CW', 'TR'],
            text: 'PASP ≈ 4 × (TR Vmax)² + RAP。',
          },
          {
            name: '運動／Dobutamine 負荷',
            tags: ['Stress'],
            text: '症狀與靜態數值不符時使用：運動時 mean PG &gt; 15 mmHg（dobutamine 時 &gt; 18 mmHg）或 PASP &gt; 60 mmHg，代表具臨床意義。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '<b>PHT 不可靠</b>：PMC 術後 24–72 小時內、嚴重 AR、LV 順應性異常（LVH、高齡、舒張功能不良）、ASD。',
          '心跳快使 E 與 A 波融合時，PHT 無法量測。',
          'Mean PG 高度依賴心跳與流量；合併 MR 時梯度偏高，不能單憑梯度分級。',
          '<b>退化性 MS</b>（嚴重 MAC）：開口不在瓣葉尖端、PHT 也不準，以 mean PG 與連續方程式為主。',
          'PMC 前需用 TEE 排除左心耳血栓，並評估 MR 程度與瓣膜型態（如 Wilkins score）。',
        ],
      },
      {
        kind: 'compare',
        title: '指引差異',
        rows: [
          ['ASE/EAE 2009', '輕度 &gt; 1.5、中度 1.0–1.5、重度 &lt; 1.0 cm²。'],
          ['ACC/AHA 2020', '<b>重度 MS：MVA ≤ 1.5 cm²</b>（PHT ≥ 150 ms）；very severe：MVA ≤ 1.0 cm²（PHT ≥ 220 ms）。'],
          ['ESC/EACTS 2021', '<b>具臨床意義的 MS：MVA ≤ 1.5 cm²</b>，即為考慮介入的門檻。'],
        ],
      },
    ],
  };

  // ===================================================================
  // TS
  // ===================================================================
  pages.ts = {
    code: 'TS',
    name: '三尖瓣狹窄',
    en: 'Tricuspid stenosis',
    source: 'ASE/EAE 2009（Baumgartner）',
    summary: '沒有輕中重三級；符合下列任一項即提示血行動力學上顯著的 TS。梯度很小，要注意呼吸變化。',
    sections: [
      {
        kind: 'grade',
        title: '顯著 TS 的指標',
        cols: ['提示顯著 TS'],
        tones: ['severe'],
        rows: [
          ['Mean gradient', '≥ 5 mmHg'],
          ['Inflow VTI', '&gt; 60 cm'],
          ['PHT', '≥ 190 ms'],
          ['Valve area（連續方程式）', '≤ 1 cm²'],
          ['輔助：RA', '≥ 中度擴大'],
          ['輔助：IVC', '擴大'],
        ],
        note: '病因：風濕性（多合併 MS）、類癌（carcinoid）、先天性、節律器導線、心內膜炎或腫塊阻塞。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: 'Mean gradient・Inflow VTI',
            tags: ['CW', 'RV inflow', 'A4C'],
            text: '從低位胸骨旁 RV inflow 或心尖四腔取 CW。三尖瓣血流會隨呼吸變化（吸氣時增加），<b>取整個呼吸週期的平均</b>，或在呼氣末閉氣時量測。',
          },
          {
            name: 'PHT',
            tags: ['CW'],
            text: '與 MS 量法相同。TVA ≈ 190 / PHT 的驗證比 MS 少，僅供參考。',
          },
          {
            name: 'Valve area（連續方程式）',
            tags: ['計算'],
            text: 'TVA = SV<sub>LVOT</sub> / VTI<sub>TV</sub>。有明顯 TR 時會低估面積，不適用。',
          },
          {
            name: '型態',
            tags: ['2D／3D'],
            text: '瓣葉增厚、舒張期圓頂狀（doming）、活動受限；3D 可直接看開口。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '<b>合併重度 TR 時梯度會偏高</b>，可能高估狹窄程度。',
          '心跳快、AF 時梯度變異大；記錄心跳並平均多拍。',
          '梯度數值很小（數 mmHg），取樣角度與呼吸相位都會明顯影響結果。',
        ],
      },
    ],
  };

  // ===================================================================
  // PS
  // ===================================================================
  pages.ps = {
    code: 'PS',
    name: '肺動脈瓣狹窄',
    en: 'Pulmonary stenosis',
    source: 'ASE/EAE 2009（Baumgartner）',
    summary: '以 CW 峰值流速與峰值梯度分級；先用 PW 確定阻塞位置（瓣下、瓣膜、瓣上、分支）。',
    sections: [
      {
        kind: 'grade',
        title: '嚴重度分級',
        cols: SEV3,
        tones: TONE3,
        rows: [
          ['Peak velocity', '&lt; 3 m/s', '3–4 m/s', '&gt; 4 m/s'],
          ['Peak gradient', '&lt; 36 mmHg', '36–64 mmHg', '&gt; 64 mmHg'],
        ],
        note: '分級用<b>峰值</b>梯度（與導管 peak-to-peak 對應較好），不是 mean gradient。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: 'Peak velocity・Peak gradient',
            tags: ['CW', 'PSAX 大血管層', 'RVOT', '肋下'],
            text: 'PSAX 主動脈瓣層或 RVOT 切面對準肺動脈血流取 CW；肋下切面常對得更準（兒童尤其）。',
          },
          {
            name: '找出阻塞位置',
            tags: ['PW', 'Color'],
            text: 'PW 從 RVOT 往肺動脈逐段移動，找出流速突然升高處：瓣下（漏斗部）、瓣膜、瓣上、分支肺動脈。',
          },
          {
            name: '串聯狹窄',
            tags: ['計算'],
            text: '瓣下流速 &gt; 1 m/s（如合併漏斗部狹窄）時，簡化 Bernoulli 會高估瓣膜梯度，改用 ΔP = 4 × (V<sub>2</sub>² − V<sub>1</sub>²)。',
          },
          {
            name: '輔助評估',
            tags: ['2D', 'CW'],
            text: 'RV 肥厚、RVSP（≈ PS 峰值梯度 + PASP，可由 TR 算出）、瓣膜型態（典型為圓頂狀 doming；Noonan 症候群常為增厚的 dysplastic 瓣膜）、狹窄後肺動脈擴張。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '<b>動態漏斗部阻塞</b>：波形為晚期達峰的匕首狀，與瓣膜狹窄的早期達峰不同。',
          '串聯狹窄時 CW 量到的是總梯度，無法分辨各段貢獻。',
          '肺動脈瓣不易顯影，角度不佳會低估流速。',
        ],
      },
    ],
  };

  // ===================================================================
  // AR
  // ===================================================================
  pages.ar = {
    code: 'AR',
    name: '主動脈瓣逆流',
    en: 'Aortic regurgitation',
    source: 'ASE 2017（Zoghbi）',
    summary: '綜合結構、定性、半定量與定量參數；多數指標一致時才下結論，不要只看彩色噴流大小。',
    sections: [
      {
        kind: 'grade',
        title: '嚴重度分級',
        cols: SEV3,
        tones: TONE3,
        rows: [
          { group: '結構' },
          ['主動脈瓣葉', '正常或異常', '正常或異常', '異常、flail 或大接合缺損'],
          ['LV 大小', '通常正常', '正常或擴大', '通常擴大（急性可正常）'],
          { group: '定性都卜勒' },
          ['LVOT 噴流寬度（中央型）', '小', '中等', '大（偏心時不定）'],
          ['Flow convergence', '無或很小', '中等', '大'],
          ['CW 噴流密度', '不完整或淡', '濃密', '濃密'],
          ['PHT', '&gt; 500 ms', '200–500 ms', '&lt; 200 ms'],
          ['降主動脈舒張期逆流', '短暫、舒張早期', '介於兩者', '全舒張期，舒張末流速 &gt; 20 cm/s'],
          { group: '半定量' },
          ['Vena contracta', '&lt; 0.3 cm', '0.3–0.6 cm', '&gt; 0.6 cm'],
          ['噴流寬 / LVOT 寬', '&lt; 25%', '25–64%', '≥ 65%'],
          ['噴流面積 / LVOT 面積', '&lt; 5%', '5–59%', '≥ 60%'],
          { group: '定量' },
          ['RVol', '&lt; 30 mL', '30–59 mL', '≥ 60 mL'],
          ['RF', '&lt; 30%', '30–49%', '≥ 50%'],
          ['EROA', '&lt; 0.10 cm²', '0.10–0.29 cm²', '≥ 0.30 cm²'],
        ],
        note: '中度可再細分：輕中度 RVol 30–44 mL、RF 30–39%、EROA 0.10–0.19 cm²；中重度 RVol 45–59 mL、RF 40–49%、EROA 0.20–0.29 cm²。<b>腹主動脈</b>出現全舒張期逆流即強烈提示重度。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: 'Vena contracta',
            tags: ['Color', 'PLAX zoom'],
            text: '放大 PLAX、縮窄彩色扇區，Nyquist 50–70 cm/s。量噴流<b>最窄處</b>（位於 flow convergence 與噴流擴散之間），垂直於噴流方向。',
          },
          {
            name: '噴流寬 / LVOT 寬',
            tags: ['Color', 'PLAX'],
            text: '在瓣膜下 1 cm 內量噴流寬度，除以同位置 LVOT 寬度。只適用於中央型噴流；偏心噴流會低估。',
          },
          {
            name: 'PHT',
            tags: ['CW', 'A5C／A3C'],
            text: 'CW 對準逆流噴流，取外緣完整的波形量下降斜率。受 LV 舒張壓與主動脈順應性影響：急性 AR 或 LVEDP 高時會變短；使用血管擴張劑時會變長。',
          },
          {
            name: '降主動脈逆流',
            tags: ['PW', '胸骨上窩'],
            text: 'PW 取樣在<b>近端降胸主動脈</b>（左鎖骨下動脈開口遠端），取樣線與血流平行；在舒張末期（心電圖 R 波頂點）量逆流速度，&gt; 20 cm/s 提示重度。也可在肋下量腹主動脈。',
          },
          {
            name: 'Volumetric 法',
            tags: ['PW', '計算'],
            text: 'RVol = SV<sub>LVOT</sub> − SV<sub>MV</sub>（二尖瓣環），RF = RVol / SV<sub>LVOT</sub>。需無明顯 MR。也可用 LV 容積（biplane／3D）算總 SV 再減去前向 SV。',
          },
          {
            name: 'PISA 法',
            tags: ['Color', 'CW', 'A5C／PLAX'],
            text: 'EROA = 2πr² × V<sub>aliasing</sub> / V<sub>max AR</sub>，RVol = EROA × VTI<sub>AR</sub>。flow convergence 常不易看清，臨床較少使用。',
          },
          {
            name: 'LV 大小與功能',
            tags: ['2D'],
            text: '量 LVEDD、LVESD（並以 BSA 校正）、LVEF；同時量主動脈根部與升主動脈直徑，確認是否為主動脈擴張造成的 AR。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '彩色噴流大小受 Nyquist、gain 影響；<b>偏心噴流</b>會被噴流寬度法低估。',
          'PHT 在 LVEDP 升高（LV 功能不良）時會縮短，與 AR 嚴重度無關；合併 MS 時也會受影響。',
          '高齡或主動脈順應性差時，降主動脈可有短暫舒張期逆流，不代表嚴重。',
          '急性重度 AR 的 LV 可能還沒擴大，PHT 很短、可見二尖瓣提早關閉。',
        ],
      },
      {
        kind: 'compare',
        title: '介入相關 LV 數值（重度 AR）',
        rows: [
          ['ACC/AHA 2020', '無症狀重度 AR：LVEF ≤ 55%（Class I）；LVESD &gt; 50 mm 或 LVESDi &gt; 25 mm/m²（2a）。'],
          ['ESC/EACTS 2021', '無症狀重度 AR：LVEF ≤ 50% 或 LVESD &gt; 50 mm 或 LVESDi &gt; 25 mm/m²（Class I）。'],
        ],
      },
    ],
  };

  // ===================================================================
  // MR
  // ===================================================================
  pages.mr = {
    code: 'MR',
    name: '二尖瓣逆流',
    en: 'Mitral regurgitation',
    source: 'ASE 2017（Zoghbi）',
    summary: '先判斷機轉（primary／secondary、Carpentier 分型），再綜合多項參數分級；偏心噴流與動態逆流最容易誤判。',
    sections: [
      {
        kind: 'grade',
        title: '嚴重度分級',
        cols: SEV3,
        tones: TONE3,
        rows: [
          { group: '結構' },
          ['二尖瓣型態', '無或輕微異常', '中度異常', '嚴重病變（flail、乳突肌斷裂、大穿孔、嚴重回縮）'],
          ['LV・LA 大小', '通常正常', '正常或輕度擴大', '擴大（慢性）'],
          { group: '定性都卜勒' },
          ['彩色噴流面積', '小、中央、窄、常短暫', '不定', '大中央噴流（&gt; 50% LA）或貼壁偏心噴流'],
          ['Flow convergence', '看不到、短暫或很小', '中等', '大，持續整個收縮期'],
          ['CW 噴流', '淡、不完整或拋物線形', '濃密但不完整或拋物線形', '全收縮期、濃密、三角形'],
          { group: '半定量' },
          ['Vena contracta', '&lt; 0.3 cm', '0.3–0.69 cm', '≥ 0.7 cm'],
          ['肺靜脈血流', '收縮期為主', '正常或收縮期變鈍', '收縮期很小或無，或收縮期逆流'],
          ['二尖瓣流入', 'A 波為主', '不定', 'E 波為主（&gt; 1.2 m/s）'],
          { group: '定量' },
          ['EROA', '&lt; 0.20 cm²', '0.20–0.39 cm²', '≥ 0.40 cm²'],
          ['RVol', '&lt; 30 mL', '30–59 mL', '≥ 60 mL'],
          ['RF', '&lt; 30%', '30–49%', '≥ 50%'],
        ],
        note: '中度可再細分：輕中度 EROA 0.20–0.29 cm²、RVol 30–44 mL、RF 30–39%；中重度 EROA 0.30–0.39 cm²、RVol 45–59 mL、RF 40–49%。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: '彩色噴流',
            tags: ['Color', 'A4C／A2C／A3C', 'PLAX'],
            text: 'Nyquist 50–70 cm/s，color gain 調到剛好沒有雜訊。多切面觀察噴流方向與大小；貼壁偏心噴流（Coanda effect）面積看起來小，但常為重度。',
          },
          {
            name: 'Vena contracta',
            tags: ['Color', 'PLAX zoom', 'A3C'],
            text: '以 PLAX 為佳（垂直接合線）。放大後量噴流最窄處，同時看得到 flow convergence、VC 與下游噴流。多股噴流的 VC 不能相加；secondary MR 的開口常呈新月形，單一切面會低估。',
          },
          {
            name: 'PISA 法',
            tags: ['Color', 'CW', 'A4C zoom'],
            text: '放大 flow convergence，將彩色基線往噴流方向移動（心尖切面向下），使 aliasing 速度約 30–40 cm/s。在<b>收縮中期</b>（與 VC 同一畫面）量瓣口到第一個 aliasing 邊界的半徑 r。<br>EROA = 2πr² × V<sub>aliasing</sub> / V<sub>max MR</sub>；RVol = EROA × VTI<sub>MR</sub>（CW）。<br>簡化法：aliasing ≈ 40 cm/s 且 MR Vmax ≈ 5 m/s 時，EROA ≈ r² / 2。',
          },
          {
            name: 'Volumetric 法',
            tags: ['PW', '2D', '計算'],
            text: '二尖瓣環直徑：心尖四腔、舒張早中期（瓣葉開最大後一格）內緣到內緣；PW 取樣在<b>瓣環水平</b>。<br>SV<sub>MV</sub> = π(D/2)² × VTI<sub>MV annulus</sub>；RVol = SV<sub>MV</sub> − SV<sub>LVOT</sub>；RF = RVol / SV<sub>MV</sub>。有明顯 AR 時不適用。也可用 LV 容積（biplane／3D）算總 SV。',
          },
          {
            name: '肺靜脈血流',
            tags: ['PW', 'A4C'],
            text: 'PW 取樣在右上肺靜脈內約 1 cm。<b>收縮期逆流</b>對重度 MR 特異性高；收縮期變鈍則可能是 AF、LA 壓升高所致，特異性低。',
          },
          {
            name: '二尖瓣 E 波・CW 波形',
            tags: ['PW', 'CW', 'A4C'],
            text: 'E 波 &gt; 1.2 m/s 提示重度（無 MS 時）；A 波為主時重度 MR 機會低。CW 呈早期達峰的三角形（LA 的 V 波造成）提示重度。',
          },
          {
            name: '機轉分類（Carpentier）',
            tags: ['2D／3D', 'TEE'],
            text: 'Type I：瓣葉活動正常（瓣環擴大、穿孔）；Type II：活動過度（prolapse、flail）；Type IIIa：收縮與舒張皆受限（風濕性）；Type IIIb：收縮期受限（缺血性／功能性 tethering）。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '<b>MVP 晚期收縮期 MR</b>：PISA 只取單一畫面會高估，以 RVol 或多畫面評估較準。',
          'Secondary MR 的逆流量常呈雙峰（收縮早期與晚期大、中期小），且開口為新月形，PISA 假設半球形會低估 EROA。',
          'Secondary MR 常合併低流量：RVol 可能未達 60 mL 但 RF、EROA 已達重度，要一併判讀。',
          '血壓升高會增加逆流量；量測時記錄血壓。',
          'AF 時每拍不同，需平均多拍。',
        ],
      },
      {
        kind: 'compare',
        title: '指引差異',
        rows: [
          ['ASE 2017', 'Primary 與 secondary 用同一套切點（重度 EROA ≥ 0.40 cm²、RVol ≥ 60 mL、RF ≥ 50%），但提醒 secondary MR 的 EROA 常被低估、RVol 受低流量影響。'],
          ['ACC/AHA 2020', 'Secondary MR 重度（Stage C/D）<b>改與 primary 相同</b>：EROA ≥ 0.40 cm²、RVol ≥ 60 mL、RF ≥ 50%。'],
          ['ESC/EACTS 2021', 'Primary：EROA ≥ 40 mm²、RVol ≥ 60 mL。Secondary：<b>EROA ≥ 30 mm²</b>（開口呈橢圓／新月形時）、<b>RVol ≥ 45 mL</b>（低流量時）即可視為重度。（舊版 ESC 2017 的 secondary 切點為 EROA ≥ 20 mm²、RVol ≥ 30 mL。）'],
          ['介入相關（primary 重度）', 'ACC/AHA 2020 與 ESC 2021 皆以 <b>LVEF ≤ 60% 或 LVESD ≥ 40 mm</b> 為無症狀者手術指標；ESC 另列 LA 容積 ≥ 60 mL/m²、AF、PASP &gt; 50 mmHg 為可考慮手術的條件。'],
        ],
      },
    ],
  };

  // ===================================================================
  // TR
  // ===================================================================
  pages.tr = {
    code: 'TR',
    name: '三尖瓣逆流',
    en: 'Tricuspid regurgitation',
    source: 'ASE 2017（Zoghbi）；擴充分級：Hahn & Zamorano 2017',
    summary: 'TR 隨前負荷與呼吸變化大；以 VC、PISA、肝靜脈血流為主，重度以上可再分 massive／torrential（經導管治療常用）。',
    sections: [
      {
        kind: 'grade',
        title: '嚴重度分級',
        cols: SEV3,
        tones: TONE3,
        rows: [
          { group: '結構' },
          ['三尖瓣型態', '正常或輕微異常', '中度異常', '嚴重病變（flail、嚴重回縮、大穿孔）'],
          ['RV・RA 大小', '通常正常', '正常或輕度擴大', '通常擴大'],
          ['IVC', '正常（&lt; 2.1 cm）', '正常或輕度擴大', '擴大'],
          { group: '定性都卜勒' },
          ['彩色噴流', '小、窄、中央', '中等中央噴流', '大中央噴流或貼壁偏心噴流'],
          ['Flow convergence', '看不到、短暫或很小', '中等', '大，持續整個收縮期'],
          ['CW 噴流', '淡、不完整或拋物線形', '濃密，拋物線或三角形', '濃密，常為早期達峰三角形'],
          { group: '半定量' },
          ['彩色噴流面積（中央型）', '未定義', '未定義', '&gt; 10 cm²'],
          ['Vena contracta', '&lt; 0.3 cm', '0.3–0.69 cm', '≥ 0.7 cm'],
          ['PISA 半徑（aliasing 28 cm/s）', '≤ 0.5 cm', '0.6–0.9 cm', '&gt; 0.9 cm'],
          ['肝靜脈血流', '收縮期為主', '收縮期變鈍', '收縮期逆流'],
          ['三尖瓣流入', 'A 波為主', '不定', 'E 波 &gt; 1.0 m/s'],
          { group: '定量' },
          ['EROA', '&lt; 0.20 cm²', '0.20–0.39 cm²', '≥ 0.40 cm²'],
          ['RVol', '&lt; 30 mL', '30–44 mL', '≥ 45 mL'],
        ],
      },
      {
        kind: 'grade',
        title: '重度以上的擴充分級',
        cols: ['重度', 'Massive', 'Torrential'],
        tones: ['severe', 'severe', 'severe'],
        rows: [
          ['Vena contracta（雙切面平均）', '0.7–1.3 cm', '1.4–2.0 cm', '≥ 2.1 cm'],
          ['EROA（PISA）', '0.40–0.59 cm²', '0.60–0.79 cm²', '≥ 0.80 cm²'],
          ['3D VCA 或定量 EROA', '75–94 mm²', '95–114 mm²', '≥ 115 mm²'],
        ],
        note: 'Hahn & Zamorano（Eur Heart J Cardiovasc Imaging 2017）提出，用於經導管三尖瓣介入的病人篩選與療效追蹤，非 ASE 正式分級。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: '切面',
            tags: ['2D', 'Color'],
            text: 'RV inflow（PLAX 變化）、PSAX 主動脈瓣層、RV-focused 心尖四腔、肋下。至少兩個正交切面評估噴流。',
          },
          {
            name: 'Vena contracta',
            tags: ['Color', 'A4C／RV inflow zoom'],
            text: '放大量噴流最窄處，取兩個正交切面平均。心尖四腔量到的是內外側寬度。',
          },
          {
            name: 'PISA 法',
            tags: ['Color', 'CW', 'A4C'],
            text: '基線往噴流方向移動使 aliasing ≈ 28 cm/s，收縮中期量半徑 r。EROA = 2πr² × V<sub>aliasing</sub> / V<sub>max TR</sub>；RVol = EROA × VTI<sub>TR</sub>。',
          },
          {
            name: '肝靜脈血流',
            tags: ['PW', '肋下'],
            text: 'PW 取樣在肝靜脈內 1–2 cm。收縮期逆流對重度 TR 特異性高；AF、RV 功能不良時收縮期本就變鈍，判讀需小心。',
          },
          {
            name: 'TR Vmax → RVSP',
            tags: ['CW'],
            text: 'RVSP = 4 × (TR Vmax)² + RAP（RAP 由 IVC 大小與塌陷率估計）。TR Vmax &gt; 2.8 m/s 提示可能肺高壓。',
          },
          {
            name: '三尖瓣環直徑',
            tags: ['2D', 'A4C', '舒張期'],
            text: '心尖四腔舒張期量瓣環直徑；<b>&gt; 40 mm 或 &gt; 21 mm/m²</b> 時，於左側瓣膜手術同時考慮三尖瓣修補（ACC/AHA、ESC 皆採用）。',
          },
          {
            name: '機轉',
            tags: ['2D／3D'],
            text: 'Primary（瓣膜本身病變）、secondary（心房型：AF 造成瓣環擴大；心室型：RV 擴大與 tethering）、CIED 導線相關。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '<b>極重度 TR</b>（RA 與 RV 壓力幾乎相等）時，TR 噴流呈層流、Vmax 低，Bernoulli 會<b>低估 RVSP</b>。',
          '前負荷、呼吸、利尿劑都會改變 TR 程度；追蹤時注意病人容積狀態。',
          '偏心或貼壁噴流面積看起來小，容易低估。',
          'PISA 在 TR 半球形假設較不成立，且流速低時半徑偏大，需多參數佐證。',
        ],
      },
    ],
  };

  // ===================================================================
  // PR
  // ===================================================================
  pages.pr = {
    code: 'PR',
    name: '肺動脈瓣逆流',
    en: 'Pulmonary regurgitation',
    source: 'ASE 2017（Zoghbi）',
    summary: '輕微 PR 在正常人很常見；明顯 PR 多見於法洛氏四重症術後、肺動脈瓣手術後。定量以 CMR 為主。',
    sections: [
      {
        kind: 'grade',
        title: '嚴重度分級',
        cols: SEV3,
        tones: TONE3,
        rows: [
          { group: '結構' },
          ['肺動脈瓣型態', '正常', '正常或異常', '異常'],
          ['RV 大小', '正常', '正常或擴大', '擴大'],
          { group: '定性都卜勒' },
          ['彩色噴流', '小，長度常 &lt; 10 mm、起始處窄', '中等', '大、起始處寬；可能很短暫'],
          ['CW 噴流', '淡、減速慢', '濃密、減速不定', '濃密、減速陡、舒張期血流提早結束'],
          ['肺動脈 vs 主動脈前向血流（PW）', '正常或稍增加', '中等', '明顯增加'],
          { group: '半定量' },
          ['噴流寬 / 瓣環寬', '—', '—', '&gt; 0.7'],
          ['PHT', '—', '—', '&lt; 100 ms'],
          ['PR index', '—', '—', '&lt; 0.77'],
          ['分支肺動脈舒張期逆流', '—', '—', '明顯'],
          { group: '定量' },
          ['RF（多以 CMR 量測）', '&lt; 20%', '20–40%', '&gt; 40%'],
        ],
        note: 'PR index = PR 持續時間 / 整個舒張期時間。',
      },
      {
        kind: 'methods',
        title: '量測參數與方法',
        items: [
          {
            name: '彩色噴流與噴流寬度',
            tags: ['Color', 'PSAX 大血管層', 'RVOT'],
            text: '在噴流起始處量寬度，除以同位置的肺動脈瓣環寬度。PR 噴流可能很短暫，用逐格回放確認。',
          },
          {
            name: 'CW 波形・PHT・PR index',
            tags: ['CW', 'PSAX'],
            text: '取樣線對準 PR 噴流。重度 PR 時 RV 與 PA 壓力很快平衡，波形減速陡、在舒張期結束前就回到基線（PHT &lt; 100 ms、PR index &lt; 0.77）。',
          },
          {
            name: '分支肺動脈逆流',
            tags: ['PW'],
            text: 'PW 取樣在左或右分支肺動脈，出現明顯舒張期逆流提示重度。',
          },
          {
            name: '用 PR 估計肺動脈壓',
            tags: ['CW', '計算'],
            text: 'Mean PAP ≈ 4 × (PR 舒張早期峰值流速)² + RAP；PADP ≈ 4 × (PR 舒張末期流速)² + RAP。',
          },
          {
            name: 'RV 大小與功能',
            tags: ['2D', 'CMR'],
            text: '追蹤 RV 擴大與功能；法洛氏四重症術後是否換瓣主要依 CMR 的 RV 容積與 RF。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '肺高壓時 PR 減速慢、流速高，會讓陡減速的指標不準。',
          'RV 順應性差（restrictive RV）時舒張期也可能提早結束，不一定是重度 PR。',
          '肺動脈瓣顯影困難，超音波定量受限，<b>需要定量時以 CMR 為準</b>。',
        ],
      },
    ],
  };

  // ===================================================================
  // Formulas
  // ===================================================================
  pages.formulas = {
    code: 'ƒ',
    name: '常用公式總表',
    en: 'Formulas',
    source: 'ASE 指引彙整',
    summary: '瓣膜評估常用的血流動力學公式，以及各自的適用條件與限制。',
    sections: [
      {
        kind: 'formula',
        title: '壓力梯度',
        items: [
          {
            name: '簡化 Bernoulli',
            formula: 'ΔP = 4 × V²',
            text: 'V 單位 m/s，ΔP 單位 mmHg。忽略黏滯損失與加速度項，且假設近端流速可忽略。',
          },
          {
            name: '完整（修正）Bernoulli',
            formula: 'ΔP = 4 × (V₂² − V₁²)',
            text: '近端流速 V₁ &gt; 1.5 m/s（如 LVOT 流速高、串聯狹窄）或遠端流速不高時使用，否則簡化式會高估梯度。',
          },
          {
            name: 'Mean gradient',
            formula: 'Mean PG = 各瞬間 4V² 的平均',
            text: '由機器描出 CW 外緣後自動計算；<b>不能</b>用平均流速代入 4V²。',
          },
        ],
      },
      {
        kind: 'formula',
        title: '流量與面積',
        items: [
          {
            name: '截面積',
            formula: 'CSA = π × (D / 2)² = 0.785 × D²',
            text: '假設開口為圓形；D 的誤差會被平方放大。',
          },
          {
            name: 'Stroke volume・Cardiac output',
            formula: 'SV = CSA × VTI\nCO = SV × HR\nSVi = SV / BSA',
            text: 'CSA 與 VTI 要在同一位置量測。SVi &lt; 35 mL/m² 為低流量。',
          },
          {
            name: '連續方程式',
            formula: 'A₁ × VTI₁ = A₂ × VTI₂\nAVA = CSA_LVOT × VTI_LVOT / VTI_AV',
            text: '同一血流經過兩處，流量相等。用於 AS、MS（無明顯 MR／AR 時）、TS、人工瓣 EOA。',
          },
          {
            name: 'DVI（Doppler velocity index）',
            formula: 'DVI = VTI_LVOT / VTI_AV\n（或 V_LVOT / V_AV）',
            text: '不需量直徑；AS 與人工主動脈瓣追蹤常用。',
          },
          {
            name: 'Qp / Qs',
            formula: 'Qp/Qs = (CSA_RVOT × VTI_RVOT) / (CSA_LVOT × VTI_LVOT)',
            text: '評估分流量；RVOT 直徑量測誤差大。',
          },
        ],
      },
      {
        kind: 'formula',
        title: '狹窄瓣口面積',
        items: [
          {
            name: 'PHT 法（MS）',
            formula: 'MVA = 220 / PHT\nPHT = 0.29 × DT',
            text: 'PHT 為壓力降到一半（流速降到峰值 / √2）所需時間（ms）。限制見 MS 頁。',
          },
          {
            name: 'PISA 法（MS）',
            formula: 'MVA = 2πr² × Va / V_peak × (α / 180)',
            text: 'α 為心房側瓣葉漏斗夾角。',
          },
        ],
      },
      {
        kind: 'formula',
        title: '逆流定量',
        items: [
          {
            name: 'PISA 法',
            formula: 'Flow = 2πr² × Va\nEROA = 2πr² × Va / V_max\nRVol = EROA × VTI_regurg',
            text: 'Va 為 aliasing 速度，V<sub>max</sub> 與 VTI 為逆流噴流的 CW。假設半球形流場；開口非圓形或被牆壁限制時誤差大。',
          },
          {
            name: '簡化 PISA（MR）',
            formula: 'EROA ≈ r² / 2',
            text: '僅適用於 Va ≈ 40 cm/s 且 MR Vmax ≈ 5 m/s（LV–LA 壓差約 100 mmHg）時。',
          },
          {
            name: 'Volumetric 法',
            formula: 'RVol = SV_逆流瓣 − SV_正常瓣\nRF = RVol / SV_逆流瓣',
            text: 'MR：SV<sub>MV</sub> − SV<sub>LVOT</sub>；AR：SV<sub>LVOT</sub> − SV<sub>MV</sub>。另一瓣也有明顯逆流時不適用。',
          },
        ],
      },
      {
        kind: 'formula',
        title: '由逆流速度推算壓力',
        items: [
          {
            name: 'RVSP／PASP',
            formula: 'RVSP = 4 × (TR Vmax)² + RAP',
            text: '無 RVOT 阻塞或 PS 時 RVSP ≈ PASP。RAP：IVC ≤ 2.1 cm 且塌陷 &gt; 50% → 3 mmHg；&gt; 2.1 cm 且塌陷 &lt; 50% → 15 mmHg；其餘 → 8 mmHg。',
          },
          {
            name: '肺動脈平均壓・舒張壓',
            formula: 'mPAP ≈ 4 × (PR 舒張早期 V)² + RAP\nPADP ≈ 4 × (PR 舒張末期 V)² + RAP',
            text: '',
          },
          {
            name: '左心房壓（由 MR）',
            formula: 'LAP ≈ SBP − 4 × (MR Vmax)²',
            text: '需無 AS 或 LVOT 阻塞（才可用收縮壓代表 LV 收縮壓）。',
          },
          {
            name: 'LV 舒張末壓（由 AR）',
            formula: 'LVEDP ≈ DBP − 4 × (AR 舒張末期 V)²',
            text: '',
          },
        ],
      },
    ],
  };

  // ===================================================================
  // AS special situations
  // ===================================================================
  pages.lfas = {
    code: 'LF',
    name: 'AS 特殊情況',
    en: 'Low-flow / discordant AS',
    source: 'ASE/EACVI 2017；ESC/EACTS 2021；ACC/AHA 2020',
    summary: 'AVA &lt; 1.0 cm² 但 mean PG &lt; 40 mmHg（分級不一致）時的判讀流程。',
    sections: [
      {
        kind: 'table',
        title: '分類',
        cols: ['類型', 'AVA', 'Mean PG', 'LVEF', 'SVi'],
        rows: [
          ['High-gradient AS', '&lt; 1.0 cm²', '≥ 40 mmHg', '不限', '不限'],
          ['Classical LFLG AS（ACC/AHA D2）', '&lt; 1.0 cm²', '&lt; 40 mmHg', '&lt; 50%', '&lt; 35 mL/m²'],
          ['Paradoxical LFLG AS（ACC/AHA D3）', '&lt; 1.0 cm²', '&lt; 40 mmHg', '≥ 50%', '&lt; 35 mL/m²'],
          ['Normal-flow low-gradient AS', '&lt; 1.0 cm²', '&lt; 40 mmHg', '≥ 50%', '≥ 35 mL/m²'],
        ],
        note: 'Paradoxical LFLG 常見於高齡、高血壓、LV 小而肥厚、AF 者。Normal-flow low-gradient 多數其實是中度 AS 或量測誤差。',
      },
      {
        kind: 'list',
        title: '步驟 1：先排除量測誤差',
        items: [
          '<b>LVOT 直徑低估</b>（最常見）→ AVA 與 SV 被低估。核對歷次數值，必要時用 3D TEE 或 CT 量 LVOT 面積。',
          'Vmax 角度不良 → 梯度低估；確認做過右胸骨旁、胸骨上窩等多切面。',
          'LVOT 取樣位置太靠近瓣膜（流速偏高）或太遠（偏低）。',
          '量測時血壓過高 → 梯度偏低；控制血壓後重測。',
          '體型小的病人用 AVAi 校正；肥胖者不宜只看 AVAi。',
        ],
      },
      {
        kind: 'methods',
        title: '步驟 2：Classical LFLG（LVEF &lt; 50%）→ 低劑量 Dobutamine 負荷',
        items: [
          {
            name: '流程',
            tags: ['DSE'],
            text: '由 2.5 或 5 μg/kg/min 開始，每 3–5 分鐘增加，最高 20 μg/kg/min。每階段記錄 LVOT VTI、AV Vmax／VTI、mean PG、AVA。<br>停止條件：Vmax ≥ 4 m/s 或 mean PG ≥ 40 mmHg、心跳較基礎值增加 &gt; 10–20 bpm 或 &gt; 100 bpm、症狀、低血壓、心律不整、已達最高劑量。',
          },
          {
            name: '真性重度 AS',
            tags: ['判讀'],
            text: '任何劑量下 <b>AVA ≤ 1.0 cm² 且 Vmax ≥ 4.0 m/s 或 mean PG ≥ 40 mmHg</b>。',
          },
          {
            name: '假性重度 AS（pseudo-severe）',
            tags: ['判讀'],
            text: '流量增加後 <b>AVA &gt; 1.0 cm²</b>、梯度仍未達重度 → 為中度 AS 合併 LV 功能不良。',
          },
          {
            name: '流量儲備（contractile reserve）',
            tags: ['判讀'],
            text: 'SV 增加 <b>≥ 20%</b> 為有流量儲備。若無流量儲備，DSE 無法判定 → 改用 CT 鈣化分數或 projected AVA。',
          },
          {
            name: 'Projected AVA',
            tags: ['計算'],
            text: 'AVA<sub>proj</sub> = AVA<sub>rest</sub> + (ΔAVA / ΔQ) × (250 − Q<sub>rest</sub>)，Q = SV / 射血時間（mL/s）。推估流量 250 mL/s 時的 AVA，&lt; 1.0 cm² 支持重度。',
          },
        ],
      },
      {
        kind: 'list',
        title: '步驟 3：Paradoxical LFLG 或 DSE 無法判定 → CT 鈣化分數',
        items: [
          'Paradoxical LFLG 不常做 DSE（LV 小，增加流量有限），<b>以 CT 鈣化分數為主</b>。',
          '同時確認：典型臨床型態（高齡、LV 小而肥厚、高血壓）、瓣膜嚴重鈣化且活動受限、排除量測誤差。',
        ],
      },
      {
        kind: 'grade',
        title: 'CT 主動脈瓣鈣化分數（Agatston units）',
        cols: ['重度不太可能', '可能重度', '極可能重度'],
        tones: ['mild', 'moderate', 'severe'],
        rows: [
          ['男性', '&lt; 1600', '≥ 2000', '≥ 3000'],
          ['女性', '&lt; 800', '≥ 1200', '≥ 1600'],
        ],
        note: '依 ESC/EACTS 2021。介於「不太可能」與「可能」之間（男 1600–1999、女 800–1199）為不確定區。ASE/EACVI 2017 與 ACC/AHA 2020 以男 ≥ 2000（或 3000）、女 ≥ 1200（或 1600）支持重度。',
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '其他造成數值不一致的情況',
        items: [
          '<b>高流量</b>（嚴重 AR、貧血、甲亢、洗腎瘻管、敗血症）：梯度偏高、AVA 中度 → 以 AVA 為準，治療流量原因後再評估。',
          '<b>Pressure recovery</b>：升主動脈細小（STJ &lt; 3.0 cm）時超音波梯度高於導管。可用能量損失指數：ELI = [EOA × A<sub>a</sub> / (A<sub>a</sub> − EOA)] / BSA（A<sub>a</sub> 為 STJ 截面積），<b>&lt; 0.6 cm²/m²</b> 提示重度。',
          '<b>AF</b>：平均多拍，SV 低時亦可能為低流量。',
        ],
      },
    ],
  };

  // ===================================================================
  // Prosthetic valves
  // ===================================================================
  pages.prosthetic = {
    code: 'PV',
    name: '人工瓣膜',
    en: 'Prosthetic valves',
    source: 'ASE 2009（Zoghbi）；ASE 2024 更新；VARC-3',
    summary: '人工瓣的正常值因型號與尺寸而異；最重要的是與<b>術後基準 echo</b>（術後 6 週至 3 個月）比較。',
    sections: [
      {
        kind: 'grade',
        title: '主動脈位人工瓣：狹窄評估',
        cols: ['正常', '可能狹窄', '明顯狹窄'],
        tones: ['normal', 'moderate', 'severe'],
        rows: [
          ['Peak velocity', '&lt; 3 m/s', '3–4 m/s', '&gt; 4 m/s'],
          ['Mean gradient', '&lt; 20 mmHg', '20–35 mmHg', '&gt; 35 mmHg'],
          ['DVI', '≥ 0.30', '0.25–0.29', '&lt; 0.25'],
          ['EOA', '&gt; 1.2 cm²', '0.8–1.2 cm²', '&lt; 0.8 cm²'],
          ['CW 波形', '三角形、早期達峰', '介於兩者', '圓弧、對稱'],
          ['Acceleration time（AT）', '&lt; 80 ms', '80–100 ms', '&gt; 100 ms'],
        ],
        note: '切點適用於非小尺寸的人工瓣。',
      },
      {
        kind: 'list',
        title: '主動脈位：Vmax &gt; 3 m/s 時怎麼判斷',
        items: [
          '<b>DVI ≥ 0.30 且 AT &lt; 80 ms</b> → 瓣膜功能正常；梯度高來自 PPM 或高流量 → 看 EOAi 與 SV。',
          '<b>DVI &lt; 0.25 且 AT &gt; 100 ms</b> → 人工瓣狹窄（血栓、pannus、瓣葉退化）→ TEE、透視或 CT。',
          'DVI &lt; 0.25 但 AT 短（&lt; 80 ms）→ 可能是 LVOT 取樣太靠近心尖、LVOT 流速被低估，重新量測。',
        ],
      },
      {
        kind: 'grade',
        title: '二尖瓣位人工瓣：狹窄評估',
        cols: ['正常', '可能狹窄', '明顯狹窄'],
        tones: ['normal', 'moderate', 'severe'],
        rows: [
          ['Peak E velocity', '&lt; 1.9 m/s', '1.9–2.5 m/s', '≥ 2.5 m/s'],
          ['Mean gradient', '≤ 5 mmHg', '6–10 mmHg', '&gt; 10 mmHg'],
          ['VTI<sub>PrMV</sub> / VTI<sub>LVOT</sub>', '&lt; 2.2', '2.2–2.5', '&gt; 2.5'],
          ['EOA', '≥ 2.0 cm²', '1–2 cm²', '&lt; 1 cm²'],
          ['PHT', '&lt; 130 ms', '130–200 ms', '&gt; 200 ms'],
        ],
        note: '梯度高、VTI 比值 &gt; 2.5 但 <b>PHT 正常（&lt; 130 ms）</b> → 優先懷疑人工瓣 MR（TTE 常被陰影遮住，需 TEE）或高流量；PHT &gt; 200 ms → 支持狹窄。',
      },
      {
        kind: 'grade',
        title: 'Patient-prosthesis mismatch（PPM）',
        cols: ['不顯著', '中度', '重度'],
        tones: ['normal', 'moderate', 'severe'],
        rows: [
          ['主動脈位 EOAi', '&gt; 0.85 cm²/m²', '0.66–0.85 cm²/m²', '≤ 0.65 cm²/m²'],
          ['主動脈位 EOAi（BMI ≥ 30）', '&gt; 0.70 cm²/m²', '0.56–0.70 cm²/m²', '≤ 0.55 cm²/m²'],
          ['二尖瓣位 EOAi', '&gt; 1.2 cm²/m²', '0.91–1.2 cm²/m²', '≤ 0.9 cm²/m²'],
        ],
        note: 'PPM：瓣膜本身功能正常，但開口相對病人體型太小。EOA 用連續方程式實測，不用廠商表格的幾何面積。',
      },
      {
        kind: 'grade',
        title: '主動脈位人工瓣逆流（含瓣周漏）',
        cols: SEV3,
        tones: TONE3,
        rows: [
          ['瓣周漏環周範圍（ASE 2009）', '&lt; 10%', '10–20%', '&gt; 20%'],
          ['瓣周漏環周範圍（VARC）', '&lt; 10%', '10–29%', '≥ 30%'],
          ['Vena contracta', '&lt; 0.3 cm', '0.3–0.6 cm', '&gt; 0.6 cm'],
          ['PHT', '&gt; 500 ms', '200–500 ms', '&lt; 200 ms'],
          ['降主動脈舒張期逆流', '短暫、舒張早期', '介於兩者', '全舒張期'],
          ['RVol', '&lt; 30 mL', '30–59 mL', '≥ 60 mL'],
          ['RF', '&lt; 30%', '30–50%', '&gt; 50%'],
        ],
        note: '瓣周漏要在 PSAX 瓣環層面看環周範圍，且需多切面確認，避免把瓣內的生理性逆流算進去。',
      },
      {
        kind: 'methods',
        title: '量測方法與重點',
        items: [
          {
            name: '術後基準 echo',
            tags: ['TTE'],
            text: '術後 6 週至 3 個月做一次完整評估作為該病人的「指紋」，之後追蹤都與此比較；梯度明顯上升（mean PG 較基準增加 ≥ 10 mmHg）即使仍在正常範圍也要警覺。',
          },
          {
            name: 'EOA（連續方程式）',
            tags: ['PW', 'CW', '計算'],
            text: '主動脈位：EOA = CSA<sub>LVOT</sub> × VTI<sub>LVOT</sub> / VTI<sub>PrAV</sub>；LVOT 直徑在人工瓣縫合環正下方量。二尖瓣位：EOA = SV<sub>LVOT</sub> / VTI<sub>PrMV</sub>（無明顯 AR 時）。',
          },
          {
            name: 'Acceleration time（AT）',
            tags: ['CW'],
            text: '從 CW 波形起點到峰值的時間；人工瓣狹窄時峰值延後、AT 變長，受量測角度影響較小。',
          },
          {
            name: '二尖瓣位 PHT',
            tags: ['CW'],
            text: '量法同 MS；但<b>不可用 220 / PHT 計算人工瓣面積</b>，只能用來輔助判斷狹窄。',
          },
          {
            name: '人工瓣 MR 的 TTE 間接線索',
            tags: ['TTE', 'TEE'],
            text: '機械瓣聲影常遮住 LA 側噴流。線索：E 速度 ≥ 1.9 m/s、VTI 比值 &gt; 2.5、PHT 正常、LV 側可見 flow convergence、LV 過度收縮、肺動脈壓上升 → 安排 TEE。',
          },
        ],
      },
      {
        kind: 'list',
        tone: 'caveat',
        title: '陷阱與注意事項',
        items: [
          '<b>雙葉機械瓣</b>中央小開口有局部高流速，CW 可能量到偏高的梯度（局部 pressure recovery），小尺寸瓣更明顯。',
          '梯度升高的鑑別：真性狹窄（血栓、pannus、瓣葉鈣化退化）、PPM、高流量（貧血、發燒、人工瓣逆流）。',
          '生物瓣梯度上升合併瓣葉變厚 → 懷疑瓣葉血栓（HALT），CT 可確認，抗凝後可能改善。',
          '機械瓣血栓 vs pannus：血栓多在近期、與抗凝不足相關，活動度受限較急；需 TEE 或透視確認瓣葉開關角度。',
        ],
      },
    ],
  };

  return { groups, pages };
})();
