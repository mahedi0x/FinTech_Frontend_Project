export const generateFinancialProjectionAI = async (formData, customApiKey = null) => {
    // Look for API Key in env, localStorage, or passed in directly
    let apiKey = customApiKey || import.meta.env.VITE_GEMINI_API_KEY;
    
    // For demo purposes, if strictly no key is found, we might want to prompt the user
    // However, we expect the user/developer to configure VITE_GEMINI_API_KEY
    if (!apiKey) {
        throw new Error("Missing Gemini API Key. Please configure VITE_GEMINI_API_KEY in your .env or input it.");
    }

    const {
        businessName, industry, startingRevenue, 
        growthRate, profitMargin, fixedAssets, 
        fundRaise, forecastPeriod
    } = formData;

    const preCalculatedData = [];
    let currentRevenue = Number(startingRevenue);
    let cumulativeRevenue = 0;
    const monthlyDepreciation = Math.round(Number(fixedAssets) / 60); // 5 years straight line
    let currentCash = Number(fundRaise) - Number(fixedAssets);

    for (let i = 1; i <= Number(forecastPeriod); i++) {
        if (i > 1) {
            currentRevenue = currentRevenue * (1 + Number(growthRate) / 100);
        }
        
        const rev = Math.round(currentRevenue);
        cumulativeRevenue += rev;
        
        const grossProfit = Math.round(rev * (Number(profitMargin) / 100));
        const netIncome = Math.round(grossProfit - monthlyDepreciation);
        currentCash += netIncome;

        const margin = Number(((netIncome / rev) * 100).toFixed(2));
        const cogs = rev - grossProfit;

        preCalculatedData.push({
            month: `Month ${i}`,
            revenue: rev,
            grossProfit: grossProfit,
            depreciation: monthlyDepreciation,
            netIncome: netIncome,
            profit: netIncome, // for backwards compatibility with existing charts
            cogs: cogs,
            margin: margin,
            cash: currentCash,
            cumRevenue: cumulativeRevenue
        });
    }

    const prompt = `
You are a highly advanced AI Financial Modeler API. 
Your singular job is to return a JSON array containing a month-by-month financial projection.
I have already computed the EXACT deterministic math required for this projection. You must output the EXACT JSON array provided below, unmodified in its values, to ensure 100% mathematical accuracy. Do not hallucinate or change the numbers.

PRE-CALCULATED EXACT FINANCIAL DATA:
${JSON.stringify(preCalculatedData, null, 2)}

There should be absolutely no markdown formatting, text, or explanations. Only return the raw JSON Array [ ... ].
`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: "application/json"
                }
            })
        });

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error?.message || 'Failed to generate projection from AI API');
        }

        const data = await response.json();
        
        if (!data.candidates || data.candidates.length === 0) {
            throw new Error('AI returned an empty response.');
        }

        const textResult = data.candidates[0].content.parts[0].text;
        
        try {
            const parsedArray = JSON.parse(textResult);
            // Verify structure lightly
            if (!Array.isArray(parsedArray)) {
                throw new Error("AI did not return a JSON array");
            }
            return parsedArray;
        } catch (parseError) {
            console.error("Failed to parse AI response:", textResult);
            throw new Error("AI returned malformed data. Please try again.");
        }
    } catch (error) {
        console.error("AI Service Error:", error);
        throw error;
    }
};
