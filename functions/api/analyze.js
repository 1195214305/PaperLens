export async function onRequest(context) {
  const { request, env } = context;

  // CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // Handle preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let paperContent = '';
    let paperUrl = '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file');
      const url = formData.get('url');

      if (url) {
        paperUrl = url.toString();
        // Fetch paper content from URL
        const paperResponse = await fetch(paperUrl);
        paperContent = await paperResponse.text();
      } else if (file && file instanceof File) {
        paperContent = await file.text();
      }
    }

    if (!paperContent && !paperUrl) {
      return new Response(JSON.stringify({ error: 'No paper content provided' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Call AI API for analysis
    const analysis = await analyzePaper(paperContent, env);

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return new Response(JSON.stringify({ error: 'Analysis failed' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
}

async function analyzePaper(content, env) {
  // Truncate content if too long
  const maxLength = 15000;
  const truncatedContent = content.length > maxLength
    ? content.slice(0, maxLength) + '...[内容已截断]'
    : content;

  const prompt = `你是一个专业的学术论文分析助手。请分析以下论文内容，并以JSON格式返回分析结果。

论文内容：
${truncatedContent}

请返回以下格式的JSON（确保是有效的JSON格式）：
{
  "title": "论文标题",
  "authors": ["作者1", "作者2"],
  "abstract": "论文摘要（如果原文没有，请根据内容生成一个简洁的摘要）",
  "keyFindings": ["核心发现1", "核心发现2", "核心发现3"],
  "methodology": "研究方法描述",
  "conclusions": "主要结论",
  "innovations": ["创新点1", "创新点2"],
  "limitations": ["局限性1", "局限性2"],
  "keywords": ["关键词1", "关键词2", "关键词3"]
}

注意：
1. 所有内容使用中文
2. 如果某些信息无法从论文中提取，请基于内容合理推断
3. 确保返回的是有效的JSON格式`;

  // Use compatible AI API
  const apiKey = env.AI_API_KEY || env.DASHSCOPE_API_KEY;
  const apiUrl = env.AI_API_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';

  if (!apiKey) {
    // Return mock data if no API key
    return getMockAnalysis(content);
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: env.AI_MODEL || 'qwen-turbo',
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || '';

    // Parse JSON from response
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    throw new Error('Invalid AI response format');
  } catch (error) {
    console.error('AI API error:', error);
    return getMockAnalysis(content);
  }
}

function getMockAnalysis(content) {
  // Extract potential title from first line
  const lines = content.split('\n').filter(l => l.trim());
  const potentialTitle = lines[0]?.slice(0, 100) || '未知论文';

  return {
    title: potentialTitle,
    authors: ['作者信息待提取'],
    abstract: '本论文探讨了相关领域的重要问题，通过系统性的研究方法，得出了有价值的结论。由于API配置问题，当前显示的是示例分析结果。',
    keyFindings: [
      '研究发现1：论文提出了新的理论框架',
      '研究发现2：实验结果验证了假设的有效性',
      '研究发现3：研究结果具有重要的实践意义',
    ],
    methodology: '本研究采用了定量与定性相结合的研究方法，通过文献综述、数据分析和案例研究等多种手段进行深入探讨。',
    conclusions: '研究表明，所提出的方法在相关领域具有显著的应用价值，为后续研究提供了重要的理论基础和实践指导。',
    innovations: [
      '提出了新的研究视角和分析框架',
      '开发了创新性的解决方案',
    ],
    limitations: [
      '样本规模有限，可能影响结果的普适性',
      '研究时间跨度较短，长期效果有待验证',
    ],
    keywords: ['学术研究', '论文分析', '智能解读'],
  };
}
