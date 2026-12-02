// Complete BCA FY Office Administration Syllabus Data (CIA Ex 1-6 & ESE Ex 7-11)

const RIBBON_TABS = [
  {
    id: 'file',
    name: 'File (Backstage)',
    status: 'On-Syllabus (Ex 1)',
    groups: [
      {
        name: 'Backstage View',
        tools: [
          { name: 'Save / Save As', path: 'File → Save / Save As', shortcut: 'Ctrl+S / F12', tip: 'Opens Backstage view to save, export, or manage documents.' },
          { name: 'Open', path: 'File → Open', shortcut: 'Ctrl+O', tip: 'Browse and open existing Word documents.' },
          { name: 'Print', path: 'File → Print', shortcut: 'Ctrl+P', tip: 'Configure printer, copies, page range, and preview.' },
          { name: 'Options', path: 'File → Options', shortcut: '—', tip: 'Customize Word settings, Ribbon, and Quick Access Toolbar.' }
        ]
      }
    ]
  },
  {
    id: 'home',
    name: 'Home',
    status: 'Core Exam Tab (Ex 1, 2, 3, 8)',
    groups: [
      {
        name: 'Font (Ex 2)',
        tools: [
          { name: 'Font Name & Size', path: 'Home → Font → Font / Size', shortcut: 'Default: Calibri 11 pt (Max: 1638 pt)', tip: 'Change typeface and size. Max font size in Word is 1638 pt.' },
          { name: 'Bold / Italic / Underline', path: 'Home → Font → B / I / U', shortcut: 'Ctrl+B / Ctrl+I / Ctrl+U', tip: 'Basic character emphasis formatting.' },
          { name: 'Subscript / Superscript', path: 'Home → Font → x₂ / x²', shortcut: 'Ctrl+= / Ctrl+Shift++', tip: 'Used for chemical formulas (H₂O) and powers (x²).' },
          { name: 'Font Color & Highlight', path: 'Home → Font → Font Color / Highlight', shortcut: '—', tip: 'Change text color or apply background highlight.' },
          { name: 'Font Effects & Dialog', path: 'Home → Font → Dialog Launcher (↘)', shortcut: 'Ctrl+D', tip: 'Opens full Font dialog (Strikethrough, Outline, Shadow, WordArt/Text Effects).' }
        ]
      },
      {
        name: 'Paragraph (Ex 3 & 8)',
        tools: [
          { name: 'Alignment (L/C/R/J)', path: 'Home → Paragraph → Align', shortcut: 'Ctrl+L / E / R / J', tip: 'Align text Left, Center, Right, or Justify.' },
          { name: 'Bullets & Numbering', path: 'Home → Paragraph → Bullets / Numbering', shortcut: 'Ctrl+Shift+L (Bullets)', tip: 'Create bulleted, numbered, or multilevel lists. Use dropdown → Define New Bullet.' },
          { name: 'Increase / Decrease Indent', path: 'Home → Paragraph → Indent', shortcut: 'Tab (sub-list) / Ctrl+M', tip: 'Shift paragraph indentation or demote list items.' },
          { name: 'Line & Paragraph Spacing', path: 'Home → Paragraph → Line Spacing', shortcut: 'Ctrl+1 / Ctrl+2 / Ctrl+5', tip: 'Adjust spacing between lines (1.0, 1.15, 1.5, 2.0) and paragraphs.' },
          { name: 'Show/Hide ¶', path: 'Home → Paragraph → ¶', shortcut: 'Ctrl+Shift+8', tip: 'Reveals hidden formatting marks (spaces, tabs, paragraph breaks).' }
        ]
      }
    ]
  },
  {
    id: 'insert',
    name: 'Insert',
    status: 'Core Exam Tab (Ex 4, 5, 6, 9, 10)',
    groups: [
      {
        name: 'Tables (Ex 6)',
        tools: [
          { name: 'Insert Table / Draw Table', path: 'Insert → Table', shortcut: 'Tab in last cell adds row', tip: 'Quick 10×10 grid, custom rows×cols (e.g., 3×5), Draw Table, or Excel Spreadsheet.' }
        ]
      },
      {
        name: 'Illustrations (Ex 9 & 10)',
        tools: [
          { name: 'Pictures / Online Pictures', path: 'Insert → Illustrations → Pictures', shortcut: '—', tip: 'Insert local images or Online Pictures (replaces legacy Clip Art in Word 2019+).' },
          { name: 'Shapes & Text Box', path: 'Insert → Illustrations / Text', shortcut: '—', tip: 'Used in Ex 10 (Visiting Card) to draw card borders and position contact text.' },
          { name: 'SmartArt', path: 'Insert → Illustrations → SmartArt', shortcut: '—', tip: 'Insert Process, List, Hierarchy diagrams. Opens SmartArt Design contextual tab.' },
          { name: 'Chart', path: 'Insert → Illustrations → Chart', shortcut: '—', tip: 'Insert Column, Bar, Pie charts with an Excel-like datasheet. Opens Chart Tools tabs.' }
        ]
      },
      {
        name: 'Header & Footer (Ex 4)',
        tools: [
          { name: 'Header / Footer', path: 'Insert → Header & Footer → Header / Footer', shortcut: '—', tip: 'Pick built-in headers/footers or Remove Header. Opens Header/Footer Tools tab.' },
          { name: 'Page Number', path: 'Insert → Header & Footer → Page Number', shortcut: '—', tip: 'Add page numbers at Top, Bottom, or Margins.' }
        ]
      },
      {
        name: 'Symbols (Ex 5)',
        tools: [
          { name: 'Equation', path: 'Insert → Symbols → Equation', shortcut: 'Alt+=', tip: 'Enters Equation mode (Linear or Professional formats) and displays Symbol palette.' },
          { name: 'Symbol', path: 'Insert → Symbols → Symbol', shortcut: '—', tip: 'Insert Greek letters (α, β, π), math symbols, and special characters.' }
        ]
      }
    ]
  },
  {
    id: 'design',
    name: 'Design',
    status: 'Core Exam Tab (Ex 4)',
    groups: [
      {
        name: 'Page Background (Ex 4)',
        tools: [
          { name: 'Watermark', path: 'Design → Page Background → Watermark', shortcut: '—', tip: 'Add preset (DRAFT, CONFIDENTIAL) or custom text/picture watermark behind text.' },
          { name: 'Page Borders', path: 'Design → Page Background → Page Borders', shortcut: '—', tip: 'Opens Borders and Shading dialog to set border style, color, width, or Art.' }
        ]
      }
    ]
  },
  {
    id: 'layout',
    name: 'Layout (Page Layout)',
    status: 'On-Syllabus (Ex 1, 3, 10)',
    groups: [
      {
        name: 'Page Setup',
        tools: [
          { name: 'Margins & Orientation', path: 'Layout → Page Setup → Margins / Orientation', shortcut: '—', tip: 'Set Portrait/Landscape and page margins (key for Visiting Card Ex 10).' },
          { name: 'Size & Columns', path: 'Layout → Page Setup → Size / Columns', shortcut: '—', tip: 'Set paper size or 2-column layout for Visiting Card.' }
        ]
      },
      {
        name: 'Paragraph',
        tools: [
          { name: 'Indent & Spacing', path: 'Layout → Paragraph → Indent / Spacing', shortcut: '—', tip: 'Numeric Left/Right indent and Before/After paragraph spacing.' }
        ]
      }
    ]
  },
  {
    id: 'mailings',
    name: 'Mailings',
    status: 'Core Exam Tab (Ex 11)',
    groups: [
      {
        name: 'Start Mail Merge',
        tools: [
          { name: 'Start Mail Merge', path: 'Mailings → Start Mail Merge → Letters / Wizard', shortcut: '—', tip: 'Choose document type (Letters, Envelopes, Labels, Email) or Step-by-Step Wizard.' },
          { name: 'Select Recipients', path: 'Mailings → Start Mail Merge → Select Recipients', shortcut: '—', tip: 'Connect Data Source (Excel, CSV, Access) or Type a New List.' }
        ]
      },
      {
        name: 'Write & Insert Fields',
        tools: [
          { name: 'Insert Merge Field', path: 'Mailings → Write & Insert Fields → Insert Merge Field', shortcut: '—', tip: 'Insert placeholders like «FirstName», «Date» into the main document.' }
        ]
      },
      {
        name: 'Preview & Finish',
        tools: [
          { name: 'Preview Results', path: 'Mailings → Preview Results', shortcut: '—', tip: 'Toggle between field codes and actual recipient data.' },
          { name: 'Finish & Merge', path: 'Mailings → Finish → Finish & Merge', shortcut: '—', tip: 'Generates one merged document containing all letters (or prints/emails).' }
        ]
      }
    ]
  },
  {
    id: 'table-tools',
    name: 'Table Design & Layout*',
    status: 'Contextual Tab (Ex 6 & 7)',
    contextual: true,
    groups: [
      {
        name: 'Table Design (Table Tools)',
        tools: [
          { name: 'Table Styles Gallery', path: 'Table Tools → Design → Table Styles (More)', shortcut: '—', tip: 'Apply built-in color/grid styles or Modify Table Style. Default is Table Grid.' },
          { name: 'Table Style Options', path: 'Table Tools → Design → Table Style Options', shortcut: '—', tip: 'Checkboxes: Header Row, Banded Rows (alternating colors), Total Row, First/Last Column.' }
        ]
      },
      {
        name: 'Table Layout (Table Tools)',
        tools: [
          { name: 'Merge & Split Cells', path: 'Table Tools → Layout → Merge Cells / Split Cells', shortcut: '—', tip: 'Essential for creating Mark Sheet headers (Ex 6).' },
          { name: 'Insert Rows/Columns', path: 'Table Tools → Layout → Rows & Columns', shortcut: 'Tab in last cell', tip: 'Add rows/columns or Distribute Rows/Columns evenly.' }
        ]
      }
    ]
  },
  {
    id: 'off-syllabus',
    name: 'References / Review / View',
    status: 'Off-Syllabus (Skip for Exam)',
    offSyllabus: true,
    groups: [
      {
        name: 'Out of Exam Scope',
        tools: [
          { name: 'References Tab', path: 'Footnotes, Citations', shortcut: 'SKIP', tip: 'Video 5 covers References — not in Exercises 1–11.' },
          { name: 'Review Tab', path: 'Spelling, Track Changes', shortcut: 'SKIP', tip: 'Video 7 covers Review — beyond exam scope.' },
          { name: 'View Tab', path: 'Zoom, Read Mode, Gridlines', shortcut: 'SKIP', tip: 'Video 8 covers View — beyond exam scope.' }
        ]
      }
    ]
  }
];

const EXERCISES = [
  {
    num: 1,
    exam: 'CIA',
    title: 'Word Menus & Submenus (The Ribbon Interface)',
    summary: 'Understand the MS Word Ribbon interface: Tabs, Groups, Commands, File Backstage, and Quick Access Toolbar.',
    paths: ['Home, Insert, Design, Layout, References, Mailings, Review, View', 'File → Backstage (Save, Open, Print, Options)'],
    shortcuts: ['Ribbon introduced in MS Word 2007 (replaced Classic menu)'],
    details: [
      'Each Ribbon tab contains named Groups of related commands (e.g., Font, Paragraph, Illustrations).',
      'The File tab opens the Backstage view for file management (Save, Open, Print, Options).',
      'Quick Access Toolbar (top-left) and contextual tabs (Table Tools, SmartArt Design) appear when needed.'
    ],
    likelyQs: [
      'Q: Which tab contains paragraph alignment? → Home tab.',
      'Q: Which tab has Mail Merge? → Mailings tab.',
      'Q: When was the Ribbon interface introduced? → Word 2007.'
    ]
  },
  {
    num: 2,
    exam: 'CIA',
    title: 'Font Formatting (Home → Font group)',
    summary: 'Apply character formatting: font family, size, Bold/Italic/Underline, colors, highlight, subscript/superscript, and font effects.',
    paths: ['Home → Font → Font / Size / B / I / U', 'Home → Font → Dialog Launcher (↘)'],
    shortcuts: ['Ctrl+D (Open Font Dialog)', 'Ctrl+B (Bold)', 'Ctrl+I (Italic)', 'Ctrl+U (Underline)'],
    details: [
      'Default font in modern Word: Calibri, size 11 pt.',
      'Maximum font size supported in Word: 1638 pt.',
      'Includes Strikethrough, Subscript (x₂), Superscript (x²), Outline, Shadow, Text Highlight, and WordArt/Text Effects.'
    ],
    likelyQs: [
      'Fill-in: Press ____ to open the Font dialog. → Ctrl+D.',
      'Q: What is the default font and size in recent Word? → Calibri 11 pt.',
      'Q: What is the maximum font size in Word? → 1638 pt.'
    ]
  },
  {
    num: 3,
    exam: 'CIA',
    title: 'Paragraph Formatting (Home → Paragraph group)',
    summary: 'Control text alignment, indentation, line spacing, and paragraph spacing.',
    paths: ['Home → Paragraph → Align (Left/Center/Right/Justify)', 'Home → Paragraph → Line and Paragraph Spacing', 'Layout → Paragraph (Indent & Spacing)'],
    shortcuts: ['Ctrl+L (Left)', 'Ctrl+E (Center)', 'Ctrl+R (Right)', 'Ctrl+J (Justify)'],
    details: [
      'Four alignments: Left, Center, Right, Justify.',
      'Increase/Decrease Indent buttons or horizontal Ruler adjust paragraph indentation.',
      'Clicking the Show/Hide paragraph mark (¶) reveals spacing and formatting symbols.'
    ],
    likelyQs: [
      'MCQ: Which button changes line spacing? → Home → Paragraph → Line and Paragraph Spacing.',
      'Q: Identify the Right Align icon and Increase Indent arrow.'
    ]
  },
  {
    num: 4,
    exam: 'CIA',
    title: 'Page Border, Watermark & Header/Footer',
    summary: 'Add background watermarks, decorative page borders, and repeating headers, footers, and page numbers.',
    paths: ['Design → Page Background → Watermark', 'Design → Page Background → Page Borders', 'Insert → Header & Footer → Header / Footer / Page Number'],
    shortcuts: ['Header/Footer Tools contextual tab appears when editing'],
    details: [
      'Watermark presets include DRAFT and CONFIDENTIAL, or custom text/image.',
      'Page Borders opens the Borders and Shading dialog (choose style, color, width).',
      'Key Header/Footer terms: "Different First Page", "Link to Previous", and "Remove Header".'
    ],
    likelyQs: [
      'Q: Which tab has the Watermark option? → Design tab.',
      'Q: Path to remove all headers? → Insert → Header → Remove Header.'
    ]
  },
  {
    num: 5,
    exam: 'CIA',
    title: 'Equations & Symbols (Insert → Symbols group)',
    summary: 'Insert mathematical equations in linear/professional format and special/Greek symbols.',
    paths: ['Insert → Symbols → Equation → Insert New Equation', 'Insert → Symbols → Symbol'],
    shortcuts: ['Alt+= (Enter Equation Mode)'],
    details: [
      'Equation mode supports both Linear and Professional math formats.',
      'Greek letters (α, β, π, Σ) are found via Insert → Symbol or inside Equation Tools Symbol palette.'
    ],
    likelyQs: [
      'MCQ: Where do you find Greek letters in Word? → Insert → Equation → Symbol sets (or Insert → Symbol).',
      'Q: Shortcut for Equation mode? → Alt+='
    ]
  },
  {
    num: 6,
    exam: 'CIA',
    title: 'Tables — Inserting a Mark Sheet (Insert → Table)',
    summary: 'Create tables using the quick grid, Insert Table dialog, Draw Table, or Excel spreadsheet, and customize cells.',
    paths: ['Insert → Table (up to 10×10 quick grid or custom size)', 'Table Tools → Design & Layout'],
    shortcuts: ['Tab (in last cell adds a new row at the end of the table)'],
    details: [
      'For a Mark Sheet layout, insert a table, then Merge/Split cells and adjust borders.',
      'Selecting a table reveals two contextual tabs: Table Design and Layout (under Table Tools).'
    ],
    likelyQs: [
      'Q: How to insert a 3×5 table? → Insert → Table, drag 3×5 on grid or specify 3 columns & 5 rows.',
      'Q: Shortcut to add a new row at the end of a table? → Press Tab in the last cell.'
    ]
  },
  {
    num: 7,
    exam: 'ESE',
    title: 'Table Formatting & Table Styles',
    summary: 'Apply built-in Table Styles and toggle Table Style Options like Header Row and Banded Rows.',
    paths: ['Table Tools → Table Design → Table Styles (More)', 'Table Tools → Table Design → Table Style Options'],
    shortcuts: ['Default style: Table Grid'],
    details: [
      'Click the "More" dropdown arrow in Table Styles gallery to see all Quick Styles or Modify Table Style.',
      'Table Style Options checkboxes: Header Row, Banded Rows (alternating row shading), Total Row, First/Last Column, Banded Columns.'
    ],
    likelyQs: [
      'Q: Which tab appears when a table is selected? → Table Tools Design (and Layout).',
      'Q: What does Banded Rows do? → Alternates row shading/colors for readability.'
    ]
  },
  {
    num: 8,
    exam: 'ESE',
    title: 'Bullets & Numbering (Home → Paragraph)',
    summary: 'Create and customize bulleted, numbered, and multilevel lists.',
    paths: ['Home → Paragraph → Bullets / Numbering / Multilevel List', 'Bullets arrow → Define New Bullet'],
    shortcuts: ['Ctrl+Shift+L (Apply default bullets)', 'Tab (Indent sub-list / Increase List Level)'],
    details: [
      'Bullet styles include dots, symbols, and pictures; Numbering includes Arabic (1, 2, 3) and Roman (I, II, III).',
      'Use Tab or Increase List Level to create nested sub-lists.'
    ],
    likelyQs: [
      'Q: Where to change bullet style? → Home → Bullets arrow → Define New Bullet.',
      'Q: Shortcut to apply bullets? → Ctrl+Shift+L.',
      'Q: How to indent a sub-list? → Press Tab or Increase List Level.'
    ]
  },
  {
    num: 9,
    exam: 'ESE',
    title: 'Illustrations: Pictures, SmartArt & Chart (Insert tab)',
    summary: 'Insert and format visual elements: Pictures, Online Pictures (Clip Art), SmartArt diagrams, and Charts.',
    paths: ['Insert → Illustrations → Pictures / Online Pictures', 'Insert → Illustrations → SmartArt', 'Insert → Illustrations → Chart'],
    shortcuts: ['Contextual tabs: SmartArt Design, Chart Tools Design/Format'],
    details: [
      'Word 2019+ uses Online Pictures instead of legacy Clip Art (for exam, treat as Insert → Pictures).',
      'SmartArt creates diagrams (List, Process, Hierarchy) and opens SmartArt Design tab.',
      'Chart opens an Excel-like datasheet to edit values (Column, Bar, Pie, etc.).'
    ],
    likelyQs: [
      'Q: Path to add a SmartArt graphic? → Insert → SmartArt.',
      'Q: How to insert a bar chart? → Insert → Chart → choose Bar.'
    ]
  },
  {
    num: 10,
    exam: 'ESE',
    title: 'Visiting Card Design (Custom Page Layout)',
    summary: 'Design a business/visiting card using page setup, shapes, text boxes, and alignment.',
    paths: ['Layout → Margins / Size / Columns', 'Insert → Shapes (Rectangle) & Text Box'],
    shortcuts: ['Freeform design — no built-in Visiting Card wizard'],
    details: [
      'Step 1: Set business-card dimensions or 2 columns on A4 with small margins.',
      'Step 2: Insert a Rectangle shape (or 2×1 Table) for the card border.',
      'Step 3: Insert Text Boxes for Name, Title, and Contact details, then apply Fill/Outline colors.'
    ],
    likelyQs: [
      'Objective fact: A visiting card is made with Shapes and Text Boxes on the Insert tab, NOT a built-in wizard.'
    ]
  },
  {
    num: 11,
    exam: 'ESE',
    title: 'Mail Merge (Mailings tab)',
    summary: 'Combine a Main Document (template letter) with a Data Source (Excel/CSV) using Merge Fields.',
    paths: ['Mailings → Start Mail Merge → Letters / Wizard', 'Mailings → Select Recipients', 'Mailings → Insert Merge Field', 'Mailings → Preview Results → Finish & Merge'],
    shortcuts: ['5-Step Flow: Start → Recipients → Insert Fields → Preview → Finish'],
    details: [
      'Main Document: The template letter containing static text and «Merge Fields».',
      'Data Source: The Excel/CSV/Access list of recipients.',
      'Merge Fields: Placeholders like «FirstName», «Date».'
    ],
    likelyQs: [
      'Q: Where to insert a merge field? → Mailings → Insert Merge Field.',
      'True/False: "Mail Merge creates separate files for each recipient." → FALSE (it generates one merged document with multiple letters).'
    ]
  }
];

const VIDEO_GUIDE = [
  { range: 'Video 1', topic: 'Home Tab (Fonts & Alignment)', ex: 'Ex 1, 2, 3', status: 'MUST WATCH', skip: false },
  { range: 'Video 2', topic: 'Insert Tab (Pictures & Equations)', ex: 'Ex 5, 9', status: 'MUST WATCH', skip: false },
  { range: 'Video 3', topic: 'Design Tab (Watermark & Page Borders)', ex: 'Ex 4', status: 'MUST WATCH', skip: false },
  { range: 'Video 4', topic: 'Layout Tab (Page Setup & Margins)', ex: 'Ex 1, 3, 10', status: 'MUST WATCH', skip: false },
  { range: 'Video 5', topic: 'References Tab (Footnotes/Citations)', ex: 'None', status: 'SKIP (Off-Syllabus)', skip: true },
  { range: 'Video 6', topic: 'Mailings Tab Introduction', ex: 'Ex 1, 11', status: 'MUST WATCH', skip: false },
  { range: 'Video 7', topic: 'Review Tab (Spell Check, Comments)', ex: 'None', status: 'SKIP (Off-Syllabus)', skip: true },
  { range: 'Video 8', topic: 'View Tab (Zoom, Read Mode)', ex: 'None', status: 'SKIP (Off-Syllabus)', skip: true },
  { range: 'Videos 9–10', topic: 'Header/Footer & Mark Sheet Tables', ex: 'Ex 4, 6', status: 'MUST WATCH', skip: false },
  { range: 'Videos 11–15', topic: 'Table Styles, Bullets, SmartArt & Charts', ex: 'Ex 7, 8, 9', status: 'MUST WATCH', skip: false },
  { range: 'Videos 16–20', topic: 'Visiting Card & Complete Mail Merge', ex: 'Ex 10, 11', status: 'MUST WATCH', skip: false }
];

const CHECKLIST_DATA = {
  cia: [
    'Home → Font (Calibri 11pt, max 1638pt, Ctrl+D, B/I/U)',
    'Home → Paragraph (Align L/C/R/J, Indent, Line Spacing)',
    'Insert → Table (3×5 grid, Draw Table, Tab for new row)',
    'Insert → Equation (Alt+=) & Symbol (Greek letters)',
    'Design → Watermark (DRAFT/CONFIDENTIAL) & Page Borders',
    'Insert → Header, Footer, Page Number & Remove Header'
  ],
  ese: [
    'Table Tools → Design → Table Styles & Banded Rows',
    'Home → Bullets (Ctrl+Shift+L) & Numbering / Sub-lists',
    'Insert → SmartArt & Chart (Excel datasheet)',
    'Visiting Card (Layout margins/columns + Insert Shapes/TextBox)',
    'Mailings → Start Mail Merge, Select Recipients, Insert Merge Field',
    'Mailings → Preview Results & Finish & Merge (1 merged doc)'
  ]
};

const REVISION_PATHS = [
  { feature: 'Font Dialog Box', path: 'Home → Font → Dialog Launcher', fact: 'Ctrl+D | Default: Calibri 11pt | Max: 1638pt' },
  { feature: 'Bold / Italic / Underline', path: 'Home → Font', fact: 'Ctrl+B / Ctrl+I / Ctrl+U' },
  { feature: 'Text Alignment', path: 'Home → Paragraph', fact: 'Ctrl+L (Left), Ctrl+E (Center), Ctrl+R (Right), Ctrl+J (Justify)' },
  { feature: 'Line & Paragraph Spacing', path: 'Home → Paragraph → Line Spacing', fact: '1.0, 1.15, 1.5, 2.0' },
  { feature: 'Bullets & Numbering', path: 'Home → Paragraph → Bullets / Numbering', fact: 'Ctrl+Shift+L (Bullets) | Tab (Sub-list)' },
  { feature: 'Watermark', path: 'Design → Page Background → Watermark', fact: 'Presets: DRAFT, CONFIDENTIAL' },
  { feature: 'Page Borders', path: 'Design → Page Background → Page Borders', fact: 'Opens Borders and Shading dialog' },
  { feature: 'Header / Footer / Page #', path: 'Insert → Header & Footer', fact: 'Different First Page, Remove Header' },
  { feature: 'Equation Mode', path: 'Insert → Symbols → Equation', fact: 'Alt+= | Linear & Professional formats' },
  { feature: 'Greek Letters / Symbols', path: 'Insert → Symbols → Symbol', fact: 'Also inside Equation Symbol palette' },
  { feature: 'Insert Table', path: 'Insert → Table', fact: '10×10 quick grid | Tab in last cell adds row' },
  { feature: 'Table Styles & Banded Rows', path: 'Table Tools → Design → Table Styles', fact: 'Default: Table Grid | Banded Rows alternates shading' },
  { feature: 'SmartArt & Chart', path: 'Insert → Illustrations → SmartArt / Chart', fact: 'Chart opens Excel-like datasheet' },
  { feature: 'Visiting Card', path: 'Layout + Insert → Shapes / Text Box', fact: 'Custom design (no built-in wizard)' },
  { feature: 'Mail Merge', path: 'Mailings → Start / Recipients / Insert Merge Field', fact: 'Generates ONE merged document' }
];

const QUIZ_BANK = [
  // CIA Questions (Ex 1-6)
  {
    exam: 'CIA', topic: 'Exercise 1', type: 'mcq',
    q: 'In which version of Microsoft Word was the Ribbon interface introduced?',
    options: ['Word 2003', 'Word 2007', 'Word 2013', 'Word 2016'],
    answer: 1,
    exp: 'The Ribbon interface replaced the Classic menu bar in Microsoft Word 2007.'
  },
  {
    exam: 'CIA', topic: 'Exercise 1', type: 'mcq',
    q: 'Which tab contains the Mail Merge tools?',
    options: ['Home', 'Insert', 'References', 'Mailings'],
    answer: 3,
    exp: 'All Mail Merge commands are located on the Mailings tab.'
  },
  {
    exam: 'CIA', topic: 'Exercise 1', type: 'mcq',
    q: 'Which tab opens the Backstage view (Save, Open, Print, Options)?',
    options: ['File', 'Home', 'View', 'Design'],
    answer: 0,
    exp: 'Clicking the File tab opens the Backstage view.'
  },
  {
    exam: 'CIA', topic: 'Exercise 2', type: 'fill',
    q: 'Press ____ to open the Font dialog box in MS Word.',
    accepted: ['ctrl+d', 'ctrl + d'],
    displayAnswer: 'Ctrl+D',
    exp: 'Ctrl+D is the keyboard shortcut to launch the Font dialog box.'
  },
  {
    exam: 'CIA', topic: 'Exercise 2', type: 'mcq',
    q: 'What is the maximum font size supported in MS Word?',
    options: ['72 pt', '409 pt', '1638 pt', '2048 pt'],
    answer: 2,
    exp: 'Although the dropdown stops at 72 pt, Word supports manual font sizes up to 1638 pt.'
  },
  {
    exam: 'CIA', topic: 'Exercise 2', type: 'mcq',
    q: 'What is the default font and size in recent versions of MS Word?',
    options: ['Times New Roman 12 pt', 'Arial 11 pt', 'Calibri 11 pt', 'Cambria 12 pt'],
    answer: 2,
    exp: 'Calibri 11 pt is the default font in modern Word versions.'
  },
  {
    exam: 'CIA', topic: 'Exercise 3', type: 'mcq',
    q: 'Which Ribbon path changes line spacing?',
    options: ['Design → Line Spacing', 'Home → Paragraph → Line and Paragraph Spacing', 'Insert → Paragraph → Spacing', 'View → Line Spacing'],
    answer: 1,
    exp: 'Line and Paragraph Spacing is in the Home tab → Paragraph group.'
  },
  {
    exam: 'CIA', topic: 'Exercise 3', type: 'mcq',
    q: 'Which shortcut aligns a paragraph to the Center?',
    options: ['Ctrl+C', 'Ctrl+E', 'Ctrl+L', 'Ctrl+J'],
    answer: 1,
    exp: 'Ctrl+E centers text (Ctrl+C is Copy!).'
  },
  {
    exam: 'CIA', topic: 'Exercise 4', type: 'mcq',
    q: 'Which tab has the Watermark and Page Borders options in modern Word?',
    options: ['Insert', 'Home', 'Design', 'View'],
    answer: 2,
    exp: 'Both Watermark and Page Borders are in Design → Page Background.'
  },
  {
    exam: 'CIA', topic: 'Exercise 4', type: 'mcq',
    q: 'What is the exact path to remove all headers from a document?',
    options: ['Design → Header → Delete', 'Insert → Header → Remove Header', 'Layout → Header → Clear', 'Home → Clear All'],
    answer: 1,
    exp: 'Go to Insert → Header → Remove Header.'
  },
  {
    exam: 'CIA', topic: 'Exercise 5', type: 'fill',
    q: 'What is the keyboard shortcut to enter Equation mode in Word?',
    accepted: ['alt+=', 'alt + =', 'alt+='],
    displayAnswer: 'Alt+=',
    exp: 'Pressing Alt+= immediately inserts a new equation box.'
  },
  {
    exam: 'CIA', topic: 'Exercise 5', type: 'mcq',
    q: 'Where do you find Greek letters like α, β, or π in MS Word?',
    options: ['Home → Font', 'Insert → Symbols (or Equation Symbol sets)', 'Design → Symbols', 'Layout → Special Characters'],
    answer: 1,
    exp: 'Greek letters are located under Insert → Symbol or inside the Equation Symbol palette.'
  },
  {
    exam: 'CIA', topic: 'Exercise 6', type: 'fill',
    q: 'Which key do you press in the last cell of a table to add a new row at the end?',
    accepted: ['tab', 'tab key'],
    displayAnswer: 'Tab',
    exp: 'Pressing Tab inside the bottom-right cell automatically appends a new row.'
  },
  {
    exam: 'CIA', topic: 'Video Notes', type: 'tf',
    q: 'True or False: Videos covering References, Review, and View tabs are on-syllabus for the CIA/ESE exam.',
    options: ['True', 'False'],
    answer: 1,
    exp: 'False! References (Video 5), Review (Video 7), and View (Video 8) are off-syllabus and can be skipped.'
  },

  // ESE Questions (Ex 7-11)
  {
    exam: 'ESE', topic: 'Exercise 7', type: 'mcq',
    q: 'Which contextual tab appears when you select a table to apply Table Styles?',
    options: ['Home → Styles', 'Table Tools → Design (Table Design)', 'Insert → Table Styles', 'Design → Page Background'],
    answer: 1,
    exp: 'Selecting a table reveals Table Tools: Design and Layout.'
  },
  {
    exam: 'ESE', topic: 'Exercise 7', type: 'mcq',
    q: 'What does the "Banded Rows" option in Table Style Options do?',
    options: ['Merges all rows', 'Adds alternating row shading/colors', 'Locks the table from editing', 'Deletes empty rows'],
    answer: 1,
    exp: 'Banded Rows applies alternating background shading to even and odd rows.'
  },
  {
    exam: 'ESE', topic: 'Exercise 8', type: 'fill',
    q: 'What is the keyboard shortcut to apply default bullets to selected text?',
    accepted: ['ctrl+shift+l', 'ctrl + shift + l'],
    displayAnswer: 'Ctrl+Shift+L',
    exp: 'Ctrl+Shift+L applies the default bulleted list style.'
  },
  {
    exam: 'ESE', topic: 'Exercise 8', type: 'mcq',
    q: 'Where do you go to create a custom bullet icon or picture bullet?',
    options: ['Insert → Bullets', 'Home → Bullets arrow → Define New Bullet', 'Design → List Styles', 'Layout → Bullets'],
    answer: 1,
    exp: 'Click the dropdown arrow next to Bullets in Home → Paragraph and choose Define New Bullet.'
  },
  {
    exam: 'ESE', topic: 'Exercise 9', type: 'mcq',
    q: 'Which path inserts a process or hierarchy diagram in MS Word?',
    options: ['Insert → Shapes', 'Insert → SmartArt', 'Design → Diagrams', 'Layout → SmartArt'],
    answer: 1,
    exp: 'SmartArt graphics are inserted via Insert → Illustrations → SmartArt.'
  },
  {
    exam: 'ESE', topic: 'Exercise 9', type: 'mcq',
    q: 'When you insert a Chart via Insert → Chart, what does Word open for editing values?',
    options: ['A Notepad window', 'An Excel-like datasheet', 'PowerPoint', 'The Font dialog'],
    answer: 1,
    exp: 'Word opens an embedded Excel-like datasheet where you enter chart categories and values.'
  },
  {
    exam: 'ESE', topic: 'Exercise 10', type: 'tf',
    q: 'True or False: MS Word has a dedicated built-in "Visiting Card Wizard" button on the Design tab.',
    options: ['True', 'False'],
    answer: 1,
    exp: 'False! A visiting card is a custom layout created using Shapes and Text Boxes on the Insert tab (plus Layout margins/columns).'
  },
  {
    exam: 'ESE', topic: 'Exercise 11', type: 'mcq',
    q: 'Where do you insert placeholders like «FirstName» in a Mail Merge letter?',
    options: ['Insert → Quick Parts', 'Mailings → Insert Merge Field', 'Home → Paste Special', 'Mailings → Select Recipients'],
    answer: 1,
    exp: 'Use Mailings → Write & Insert Fields → Insert Merge Field.'
  },
  {
    exam: 'ESE', topic: 'Exercise 11', type: 'tf',
    q: 'True or False: Mail Merge creates separate individual .docx files on your desktop for each recipient.',
    options: ['True', 'False'],
    answer: 1,
    exp: 'False! Finish & Merge generates ONE merged document containing multiple letters (one per recipient).'
  },
  {
    exam: 'ESE', topic: 'Exercise 11', type: 'mcq',
    q: 'In Mail Merge, what is the Excel or CSV file containing names and addresses called?',
    options: ['Main Document', 'Data Source', 'Merge Field', 'Template Grid'],
    answer: 1,
    exp: 'The recipient list is called the Data Source, while the letter template is the Main Document.'
  }
];
