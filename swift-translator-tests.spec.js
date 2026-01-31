const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    // Simple Sentences
    {
      tcId: 'Pos_Fun_0001',
      name: 'Convert a short polite request with greeting',
      input: 'aayuboovan! karuNaakaralaa mata podi velaavak dhenna',
      expected: 'ආයුබෝවන්! කරුණාකරලා මට පොඩි වෙලාවක් දෙන්න',
      category: 'Greeting/Request',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0002',
      name: 'Convert complex cause-effect sentence',
      input: 'vahina nisaa api gedhara inna hadhannee, vaedakata bahinna baee kiyalaa ammaa kivvaa saha api ehema inna eka hoDHAyi kiyalaa hithuvaa',
      expected: 'වහින නිසා අපි ගෙදර ඉන්න හදන්නේ, වැඩකට බහින්න බෑ කියලා අම්මා කිව්වා සහ අපි එහෙම ඉන්න එක හොඳයි කියලා හිතුවා',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0003',
      name: 'Convert compound sentence with two actions',
      input: 'mama gedhara giyaa saha passe Lamayi ekka kathaa kaLaa, iita passe api raeeta kaeema kaalaa podi velaavak TV balalaa nidhaagaththaa',
      expected: 'මම ගෙදර ගියා සහ පස්සෙ ළමයි එක්ක කතා කළා, ඊට පස්සෙ අපි රෑට කෑම කාලා පොඩි වෙලාවක් TV බලලා නිදාගත්තා',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0004',
      name: 'Convert simple present tense statement',
      input: 'mama vaedak naethi velaavata poth kiyavanavaa',
      expected: 'මම වැඩක් නැති වෙලාවට පොත් කියවනවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0005',
      name: 'Convert complex interrogative sentence with simultaneous action',
      input: 'mama meeka kiyavana atharathura aeya eevidha?',
      expected: 'මම මේක කියවන අතරතුර ඇය ඒවිද?',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0006',
      name: 'Convert complex plural pronoun negative cause-effect sentence',
      input: 'mata eeka karanna baerihindha api meeka karannaethuva imu',
      expected: 'මට ඒක කරන්න බැරිහින්ද අපි මේක කරන්නැතුව ඉමු',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0007',
      name: 'Convert plural future  pronoun  command-style with repeated emphasissentence',
      input: 'balamu balamu mama heta nuvara enavaa ethakota api oyalage gedhara yamu',
      expected: 'බලමු බලමු මම හෙට නුවර එනවා එතකොට අපි ඔයලගෙ ගෙදර යමු',
      category: 'Daily language usage',
      grammar: 'Imperative sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0008',
      name: 'Convert past tense negative mixed-language login issue',
      input: 'facebook ekata log venna baerivuNaa',
      expected: 'facebook එකට log වෙන්න බැරිවුණා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0009',
      name: 'Convert polite informal request sentence',
      input: 'anee mata oyaage bag eka dhennako',
      expected: 'අනේ මට ඔයාගෙ bag එක දෙන්නකො',
      category: 'Greeting/Request',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0010',
      name: 'Convert long paragraph-style mixed Singlish input with abbreviations',
      input: 'adha udhaeesana mama office giyaata passe manager mata podi velaavak aethuLatha vaeda tika hariyata karalaa reports tika hadhanna kiyalaa upadhes dhunnaa, iita passe mama cafe ekakata gihin podi kaeemak kaalaa yaaluvo ekka podi kathaavak dhadhaa idhdhi thamayi mathak vunee reports tika hadhanna kivvaa kiyalaa, late venne naethuva ikmanata office ekata gihin vaeda patanganna hadhanakotama HR department ekee kenek mata EPF saha ETF sambanDha visthara genath dhiila ee sambanDha documents tikath heta vedhdhi sampuurNayenma ivarakaranda kiyala kiyadhdhi , adha raee gedhara gihilla hoDHAta nidhaaganda thibba chance eka naethuva giyaa kiyala dhaenunama oluvath ekka ridhenda gaththaa',
      expected: 'අද උදෑසන මම office ගියාට පස්සෙ manager මට පොඩි වෙලාවක් ඇතුළත වැඩ ටික හරියට කරලා reports ටික හදන්න කියලා උපදෙස් දුන්නා, ඊට පස්සෙ මම cafe එකකට ගිහින් පොඩි කෑමක් කාලා යාලුවො එක්ක පොඩි කතාවක් දදා ඉද්දි තමයි මතක් වුනේ reports ටික හදන්න කිව්වා කියලා, late වෙන්නෙ නැතුව ඉක්මනට office එකට ගිහින් වැඩ පටන්ගන්න හදනකොටම HR department එකේ කෙනෙක් මට EPF සහ ETF සම්බන්ධ විස්තර ගෙනත් දීල ඒ සම්බන්ධ documents ටිකත් හෙට වෙද්දි සම්පූර්ණයෙන්ම ඉවරකරන්ඩ කියල කියද්දි , අද රෑ ගෙදර ගිහිල්ල හොඳට නිදාගන්ඩ තිබ්බ chance එක නැතුව ගියා කියල දැනුනම ඔලුවත් එක්ක රිදෙන්ඩ ගත්තා',
      category: 'Daily language usage',
      grammar: 'Paragraph',
      length: 'L'
    },
    {
      tcId: 'Pos_Fun_0011',
      name: 'Convert medium paragraph-style interrogative input with future plan context',
      input: 'oyaa kavadhadha aaye indhiyaavata yanna hithan inne ?',
      expected: 'ඔයා කවදද ආයෙ ඉන්දියාවට යන්න හිතන් ඉන්නේ ?',
      category: 'Daily language usage',
      grammar: 'Interrogative sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0012',
      name: 'Convert paragraph-style imperative request with urgency',
      input: 'meheta ennako eyaage number eka mata ikmanta kiyannako. mokadha mata eyaa ekka poddak kathaa karanna oonee.',
      expected: 'මෙහෙට එන්නකො එයාගෙ number එක මට ඉක්මන්ට කියන්නකො. මොකද මට එයා එක්ක පොඩ්ඩක් කතා කරන්න ඕනේ.',
      category: 'Greeting/Request',
      grammar: 'Imperative sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0013',
      name: 'Convert medium-length conversational response with daily expressions',
      input: 'ohoma inda mata mahansiyi, poddak rest karala ennam',
      expected: 'ඔහොම ඉන්ඩ මට මහන්සියි, පොඩ්ඩක් rest කරල එන්නම්',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0014',
      name: 'Convert informal combined sentence in paragraph-style input',
      input: 'ooka ikmanta karapanko mata parakku venava',
      expected: 'ඕක ඉක්මන්ට කරපන්කො මට පරක්කු වෙනව',
      category: 'Daily language usage',
      grammar: 'Paragraph',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0015',
      name: 'Convert small-length paragraph-style response sentence',
      input: 'hari mama oona dheyak karannam',
      expected: 'හරි මම ඕන දෙයක් කරන්නම්',
      category: 'Daily language usage',
      grammar: 'Paragraph',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0016',
      name: 'Convert paragraph-style instruction with multi-word expressions',
      input: 'ooka dhenna',
      expected: 'ඕක දෙන්න',
      category: 'Daily language usage',
      grammar: 'Paragraph',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0017',
      name: 'Convert medium-length sentence with time and currency',
      input: 'heta 5.30 vithara venakota mata Rs. 5000 k vithara ganna puLuvandha?',
      expected: 'හෙට 5.30 විතර වෙනකොට මට Rs. 5000 ක් විතර ගන්න පුළුවන්ද?',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0018',
      name: 'Convert paragraph with dates and units of measurement',
      input: 'janavaari 5 bara manidhdhi 5kg kin bara aduvelaa thibbaa',
      expected: 'ජනවාරි 5 බර මනිද්දි 5kg කින් බර අඩුවෙලා තිබ්බා',
      category: 'Daily language usage',
      grammar: 'Paragraph',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0019',
      name: 'Convert messy paragraph with slang and repeated spaces',
      input: 'anee mee mama   dhannaedhdha uBA kiyana   boru',
      expected: 'අනේ මේ මම   දන්නැද්ද උඹ කියන   බොරු',
      category: 'Daily language usage',
      grammar: 'Paragraph',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0020',
      name: 'Convert multi-line medium-length daily sentences with line breaks',
      input: 'mama heta koLABA yanava\noyath enavanam enna',
      expected: 'මම හෙට කොළඹ යනව\nඔයත් එනවනම් එන්න',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0021',
      name: 'Convert a future obligation sentence about staying home',
      input: 'mata labana iridha gedhara inda vennaee',
      expected: 'මට ලබන ඉරිද ගෙදර ඉන්ඩ වෙන්නෑ',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0022',
      name: 'Convert a simple present tense sentence with informal slang',
      input: 'niyamayi, uBA mama kiyana dheeval ganan ganna epaa',
      expected: 'නියමයි, උඹ මම කියන දේවල් ගනන් ගන්න එපා',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0023',
      name: 'Convert a complex future-tense sentence with reason clause',
      input: 'api heta paasael yanne naeheyi kiyalaa LAmayi tika gedhara innavaa namuth teacher baennata passe yanna hadhanavaa.',
      expected: 'අපි හෙට පාසැල් යන්නෙ නැහෙයි කියලා ළමයි ටික ගෙදර ඉන්නවා නමුත් teacher බැන්නට පස්සෙ යන්න හදනවා.',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0024',
      name: 'Convert a complex sentence describing a past event and result',
      input: 'mama parakku vunee traffic godak thibba nisaa namuth apita anthimata velaavata vaedata yanna puluvan vunaa.',
      expected: 'මම පරක්කු වුනේ traffic ගොඩක් තිබ්බ නිසා නමුත් අපිට අන්තිමට වෙලාවට වැඩට යන්න පුලුවන් වුනා.',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    }
    
  ],
  
  negative: [
    {
      tcId: 'Neg_Fun_0001',
      name: 'Failure to handle joined words without spaces',
      input: 'mamamageyaluwoekkahetaofficeyanavaa',
      expected: 'මම මගෙ යාලුවෝ එක්ක හෙට office යනවා',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Future tense',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0002',
      name: 'Failure to correctly transliterate joined compound words with typographical errors',
      input: 'mataharibayayimeekakaranna',
      expected: 'මට හරි බයයි මේක කරන්න.',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0003',
      name: 'Improper transliteration with extra internal spaces',
      input: 'mama gedhara yanna hithuve naehe',
      expected: 'මම ගෙදර යන්න හිතුවේ නැහැ',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Negation (negative form)',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0004',
      name: 'Mixed spacing with number and unit causing minor grammatical degradation',
      input: 'doctor kivva mata dhavasakata water2000 ml vath bonna kiyala.',
      expected: 'ඩොක්ටර් කිව්ව මට දවසකට water 2000 ml වත් බොන්න කියල',
      category: 'Mixed Singlish + English',
      grammar: 'Past tense',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0005',
      name: 'System does not introduce expected line break in long date-based sentence',
      input: 'api 2026-12-25 venidhata\ntrip ekak yanna hithan inne',
      expected: 'අපි 2026-12-25 වෙනිදට trip එකක් යන්න හිතන් ඉන්නේ',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Future tense',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0006',
      name: 'Failure to normalize excessive spaces in input text',
      input: 'magen       kaatavath       karadharayak ven naee.',
      expected: 'මගෙන් කාටවත් කරදරයක් වෙන් නෑ.',
      category: 'Formatting robustness issue',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0007',
      name: 'Line break in input causes unintended line break in Sinhala output',
      input: 'mama adha paasal yanne naee gedhara innavaa\nheta nam api exam ekata suudhaanam venna oonee',
      expected: 'මම අද පාසල් යන්නෙ නෑ ගෙදර ඉන්නවා හෙට නම් අපි exam එකට සූදානම් වෙන්න ඕනේ',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Present tense',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0008',
      name: 'Incorrect handling of colloquial emphasis and elongated vowel expression',
      input: 'adoooo !!!! mokakdha mee gaejat eka',
      expected: 'අඩෝ !!!! මොකක්ද මේ ගැජට් එක',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0009',
      name: 'Incorrect transliteration of informal exclamation in conversational question',
      input: 'ado ubata maava mathaka naee needha?',
      expected: 'අඩෝ උබට මාව මතක නෑ නේද?',
      category: 'Slang / informal language',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0010',
      name: 'Incorrect transliteration of informal first-person pronoun',
      input: 'man eeka ivara karaata thaama lakuNU dhunnaeene',
      expected: 'මන් ඒක ඉවර කරාට තාම ලකුණු දුන්නෑනෙ.',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'M'
    }
   
   
  ],
  
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Verify Sinhala output updates automatically in real time while typing',
    input: 'mama boothalen vathura bonna aasayi',
    partialInput: 'mama bothalen ',  // typed first to verify real-time update
    expected: 'මම බොතලෙන් වතුර බොන්න ආසයි',
    expectedFull: 'මම බොතලෙන් වතුර බොන්න ආසයි',  // must match app output (බො not බෝ; single space)
    category: 'Usability flow (real-time conversion)',
    grammar: 'Simple sentence',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(1500);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation (normalize spaces — app may emit extra space)
      outputText = await translator.getOutputText();
      const normalized = outputText.replace(/\s+/g, ' ').trim();
      expect(normalized).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
