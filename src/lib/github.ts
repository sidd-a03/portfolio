export const getGithubContribution = async () => {
  try {
    const [graphResponse, commitsResponse] = await Promise.all([
      fetch('https://github-contributions-api.jogruber.de/v4/sidd-a03?y=last', {
        next: { revalidate: 3600 },
      }),
      fetch('https://github-contributions-api.jogruber.de/v4/sidd-a03', {
        next: { revalidate: 3600 },
      })
    ]);

    if (!graphResponse.ok || !commitsResponse.ok) {
      throw new Error("Failed to fetch contribution data");
    }
    const graphData = await graphResponse.json();
    const commitsData = await commitsResponse.json();

    return {
      graph: graphData.contributions,
      commits: commitsData.total
    };
    
  } catch (error) {
    console.error("GitHub Contribution Fetch Error:", error);
    return {
      graph: [],
      commits: {}
    };
  }  
}

export const getGithubResponse = async () => {
  try {
    const response = await fetch("https://api.github.com/user/repos?visibility=all&affiliation=owner&per_page=100", {
      headers: {
        "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`,
        "Accept": "application/vnd.github+json",
        'X-GitHub-Api-Version': '2022-11-28'
      },
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      throw new Error(`GitHub API Error: ${response.status}`);
    }

    const data = await response.json();
    const languages = new Map<string, number>();

    data.forEach((repo: any) => {
      if (repo.language) {
        languages.set(repo.language, (languages.get(repo.language) || 0) + 1);
      }
    });

    return {
      totalCount: data.length,
      languages
    };

  } catch (error) {
    console.error("GitHub Repo Fetch Error:", error);
    return {
      totalCount: 0,
      languages: new Map<string, number>()
    };
  }
}