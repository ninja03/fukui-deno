// 福井恐竜図鑑MCP - Deno Deploy版
// deno run --allow-net server.ts
// または Deno Deploy にデプロイ

// 恐竜データ
const dinosaurData = {
  dinosaurs: [
    {
      id: "fukuiraptor",
      name: "フクイラプトル",
      scientificName: "Fukuiraptor kitadaniensis",
      meaning: "福井の盗賊",
      period: "白亜紀前期（約1億2000万年前）",
      discoveryYear: 2000,
      discoveryLocation: "福井県勝山市北谷町",
      length: "約4.2メートル",
      weight: "約175キログラム",
      diet: "肉食",
      features: [
        "鋭い鉤爪を持つ",
        "二足歩行の獣脚類",
        "アロサウルス上科に属する"
      ],
      trivia: "福井県で発見され、初めて学名がついた肉食恐竜。"
    },
    {
      id: "fukuisaurus",
      name: "フクイサウルス",
      scientificName: "Fukuisaurus tetoriensis",
      meaning: "福井のトカゲ",
      period: "白亜紀前期（約1億2000万年前）",
      discoveryYear: 2003,
      discoveryLocation: "福井県勝山市北谷町",
      length: "約4.7メートル",
      weight: "約400キログラム",
      diet: "草食",
      features: [
        "イグアノドン類",
        "くちばしのような口",
        "頬歯で植物をすりつぶして食べた"
      ],
      trivia: "福井県で2番目に学名がついた恐竜。"
    },
    {
      id: "fukuititan",
      name: "フクイティタン",
      scientificName: "Fukuititan nipponensis",
      meaning: "福井の巨人",
      period: "白亜紀前期（約1億2000万年前）",
      discoveryYear: 2010,
      discoveryLocation: "福井県勝山市北谷町",
      length: "約10メートル",
      weight: "約5トン",
      diet: "草食",
      features: [
        "竜脚類（首長竜）",
        "長い首と尾を持つ",
        "四足歩行"
      ],
      trivia: "福井県で発見された初めての竜脚類。"
    },
    {
      id: "fukuivenator",
      name: "フクイベナートル",
      scientificName: "Fukuivenator paradoxus",
      meaning: "福井の狩人",
      period: "白亜紀前期（約1億2000万年前）",
      discoveryYear: 2016,
      discoveryLocation: "福井県勝山市北谷町",
      length: "約2.5メートル",
      weight: "約25キログラム",
      diet: "雑食の可能性",
      features: [
        "小型の獣脚類",
        "マニラプトル類",
        "鳥類に近い特徴を持つ"
      ],
      trivia: "種小名の'paradoxus'は「逆説的な」という意味。"
    },
    {
      id: "koshisaurus",
      name: "コシサウルス",
      scientificName: "Koshisaurus katsuyama",
      meaning: "越の国のトカゲ",
      period: "白亜紀前期（約1億2000万年前）",
      discoveryYear: 2015,
      discoveryLocation: "福井県勝山市北谷町",
      length: "約3メートル",
      weight: "約150キログラム",
      diet: "草食",
      features: [
        "原始的な鳥脚類",
        "小型の植物食恐竜",
        "二足歩行"
      ],
      trivia: "福井県の旧国名「越前国」にちなんで命名された。"
    }
  ]
};

// MCPサーバー情報
const serverInfo = {
  name: "fukui-dinosaur-mcp",
  version: "1.0.0",
  description: "福井県で発見された恐竜の情報を提供するMCP"
};

// ツール定義
const tools = [
  {
    name: 'search_dinosaur',
    description: '恐竜の名前や特徴で検索します',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: '検索キーワード（恐竜名、特徴、発見年など）',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_dinosaur_by_id',
    description: '特定の恐竜の詳細情報を取得します',
    inputSchema: {
      type: 'object',
      properties: {
        dinosaur_id: {
          type: 'string',
          description: '恐竜のID',
          enum: dinosaurData.dinosaurs.map(d => d.id),
        },
      },
      required: ['dinosaur_id'],
    },
  },
  {
    name: 'list_all_dinosaurs',
    description: '福井県で発見された全ての恐竜をリスト表示します',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'get_random_dinosaur',
    description: 'ランダムに恐竜を1体紹介します',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'generate_quiz',
    description: '恐竜クイズを生成します',
    inputSchema: {
      type: 'object',
      properties: {
        difficulty: {
          type: 'string',
          description: '難易度',
          enum: ['easy', 'medium', 'hard'],
          default: 'medium',
        },
      },
    },
  },
];

// ツール実行関数
function executeTool(name: string, args: any) {
  switch (name) {
    case 'search_dinosaur': {
      const query = args.query.toLowerCase();
      const results = dinosaurData.dinosaurs.filter(dino => 
        dino.name.includes(query) ||
        dino.scientificName.toLowerCase().includes(query) ||
        dino.diet.includes(query) ||
        dino.features.some(f => f.includes(query)) ||
        dino.trivia.includes(query) ||
        dino.discoveryYear.toString().includes(query)
      );

      if (results.length === 0) {
        return {
          content: [
            {
              type: 'text',
              text: `「${args.query}」に該当する恐竜は見つかりませんでした。`,
            },
          ],
        };
      }

      const resultText = results.map(dino => 
        `🦕 ${dino.name}（${dino.scientificName}）\n` +
        `   発見年: ${dino.discoveryYear}年\n` +
        `   体長: ${dino.length}、食性: ${dino.diet}`
      ).join('\n\n');

      return {
        content: [
          {
            type: 'text',
            text: `検索結果（${results.length}件）:\n\n${resultText}`,
          },
        ],
      };
    }

    case 'get_dinosaur_by_id': {
      const dino = dinosaurData.dinosaurs.find(d => d.id === args.dinosaur_id);
      
      if (!dino) {
        return {
          content: [
            {
              type: 'text',
              text: `ID「${args.dinosaur_id}」の恐竜は見つかりませんでした。`,
            },
          ],
        };
      }

      const details = `🦕 ${dino.name}（${dino.scientificName}）

【基本情報】
・学名の意味: ${dino.meaning}
・生息時代: ${dino.period}
・発見年: ${dino.discoveryYear}年
・発見場所: ${dino.discoveryLocation}

【身体的特徴】
・体長: ${dino.length}
・推定体重: ${dino.weight}
・食性: ${dino.diet}

【特徴】
${dino.features.map(f => `・${f}`).join('\n')}

【豆知識】
${dino.trivia}`;

      return {
        content: [
          {
            type: 'text',
            text: details,
          },
        ],
      };
    }

    case 'list_all_dinosaurs': {
      const list = dinosaurData.dinosaurs.map((dino, index) => 
        `${index + 1}. ${dino.name}（${dino.scientificName}）\n` +
        `   - ${dino.diet}、体長${dino.length}\n` +
        `   - ${dino.discoveryYear}年発見`
      ).join('\n\n');

      return {
        content: [
          {
            type: 'text',
            text: `福井県で発見された恐竜一覧（${dinosaurData.dinosaurs.length}種）:\n\n${list}`,
          },
        ],
      };
    }

    case 'get_random_dinosaur': {
      const randomIndex = Math.floor(Math.random() * dinosaurData.dinosaurs.length);
      const dino = dinosaurData.dinosaurs[randomIndex];

      return {
        content: [
          {
            type: 'text',
            text: `今日のおすすめ恐竜は...\n\n🎲 ${dino.name}（${dino.scientificName}）です！\n\n${dino.trivia}\n\n詳細を知りたい場合は、get_dinosaur_by_id で「${dino.id}」を指定してください。`,
          },
        ],
      };
    }

    case 'generate_quiz': {
      const difficulty = args.difficulty || 'medium';
      const randomDino = dinosaurData.dinosaurs[Math.floor(Math.random() * dinosaurData.dinosaurs.length)];
      
      let quiz = '';
      
      if (difficulty === 'easy') {
        quiz = `【初級クイズ】\n\n` +
          `Q: ${randomDino.diet}恐竜で、体長が${randomDino.length}の福井県の恐竜は？\n\n` +
          `ヒント: 名前に「フクイ」がつくかも...？`;
      } else if (difficulty === 'medium') {
        quiz = `【中級クイズ】\n\n` +
          `Q: ${randomDino.discoveryYear}年に発見され、「${randomDino.meaning}」という意味の学名を持つ恐竜は？\n\n` +
          `ヒント: ${randomDino.features[0]}`;
      } else {
        quiz = `【上級クイズ】\n\n` +
          `Q: 次の特徴を持つ恐竜の学名は？\n` +
          `・${randomDino.features.join('\n・')}\n\n` +
          `ヒント: ${randomDino.period}の恐竜です`;
      }
      
      quiz += `\n\n答えを知りたい場合は、search_dinosaurで特徴を検索してみてください！`;

      return {
        content: [
          {
            type: 'text',
            text: quiz,
          },
        ],
      };
    }

    default:
      return {
        content: [
          {
            type: 'text',
            text: `Unknown tool: ${name}`,
          },
        ],
      };
  }
}

// HTTPハンドラー
async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  
  // CORS対応
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // OPTIONS リクエスト対応
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  // ルートパスでサーバー情報を返す
  if (url.pathname === '/') {
    return new Response(JSON.stringify({
      ...serverInfo,
      endpoints: {
        listTools: '/tools',
        callTool: '/tools/call'
      }
    }), { headers });
  }

  // ツール一覧
  if (url.pathname === '/tools' && req.method === 'GET') {
    return new Response(JSON.stringify({ tools }), { headers });
  }

  // ツール実行
  if (url.pathname === '/tools/call' && req.method === 'POST') {
    try {
      const body = await req.json();
      const { name, arguments: args } = body;
      
      const result = executeTool(name, args || {});
      return new Response(JSON.stringify(result), { headers });
    } catch (error) {
      return new Response(JSON.stringify({
        error: error.message
      }), { status: 400, headers });
    }
  }

  // 404
  return new Response(JSON.stringify({
    error: 'Not Found',
    message: `Path ${url.pathname} not found`
  }), { status: 404, headers });
}

// サーバー起動
const port = parseInt(Deno.env.get('PORT') || '8000');
console.log(`🦕 福井恐竜図鑑MCP サーバー起動中: http://localhost:${port}`);
console.log(`📍 エンドポイント:`);
console.log(`   GET  / - サーバー情報`);
console.log(`   GET  /tools - ツール一覧`);
console.log(`   POST /tools/call - ツール実行`);

Deno.serve({ port }, handler);