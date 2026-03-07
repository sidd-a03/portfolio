import { GraphQLResponse, LanguageEdge, RepositoryNode } from "@/types";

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

    return {
      totalCount: data.length,
    };

  } catch (error) {
    console.error("GitHub Repo Fetch Error:", error);
    return {
      totalCount: 0,
      languages: new Map<string, number>()
    };
  }
}

export async function getLanguageStats() {
  const languageTotals = new Map<string, number>();
  let totalBytes = 0;
  
  let hasNextPage = true;
  let cursor = null;

  try {
    while (hasNextPage) {
      const query = `
        query($cursor: String) {
          viewer {
            repositories(first: 100, after: $cursor, ownerAffiliations: OWNER) {
              pageInfo {
                hasNextPage
                endCursor
              }
              nodes {
                name
                languages(first: 100, orderBy: {field: SIZE, direction: DESC}) {
                  edges {
                    size
                    node {
                      name
                    }
                  }
                }
              }
            }
          }
        }
      `;

      const response = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, variables: { cursor } }),
      });

      if (!response.ok) {
        throw new Error(`GitHub API error: Status ${response.status}`);
      }

      const result = await response.json() as GraphQLResponse;

      if (result.errors) {
        console.error("GraphQL Query Errors:", result.errors);
        throw new Error("Failed to execute GraphQL query");
      }

      const reposData = result.data.viewer.repositories;

      reposData.nodes.forEach((repo: RepositoryNode) => {
        repo.languages.edges.forEach((edge: LanguageEdge) => {
          const langName = edge.node.name;
          const byteSize = edge.size;

          languageTotals.set(langName, (languageTotals.get(langName) || 0) + byteSize);
          totalBytes += byteSize;
        });
      });

      hasNextPage = reposData.pageInfo.hasNextPage;
      cursor = reposData.pageInfo.endCursor;
    }

    const sortedLanguageTotals = [...languageTotals.entries()].sort((a, b) => b[1] - a[1]);

    return { languageTotals: sortedLanguageTotals, totalBytes, success: true };

  } catch (error) {
    console.error("Failed to fetch language stats:", error);
    
    return { 
      languageTotals: [] as [string, number][],
      totalBytes: 0, 
      success: false 
    };
  }
}