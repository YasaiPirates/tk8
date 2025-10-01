// API functions for block list management
export interface BlockListResponse {
  ok: boolean
  type: string
  data: string[]
}

export interface BlockListUpdateRequest {
  op: "add" | "remove"
  pids: string[]
}

export interface BlockListUpdateResponse {
  ok: boolean
  type: string
  data: string[]
}

export interface ApiError {
  ok: false
  error: {
    code: string
    message: string
  }
}

// Get block list for specific type
export async function getBlockList(type: "chinese" | "hack" | "lag" | "family"): Promise<BlockListResponse | ApiError> {
  try {
    const response = await fetch(`/api/v1/block/list?type=${type}`, {
      headers: {
        "Cache-Control": "no-store",
      },
    })

    const result = await response.json()
    return result
  } catch (error) {
    console.error("[v0] Failed to fetch block list:", error)
    return {
      ok: false,
      error: {
        code: "NETWORK_ERROR",
        message: "차단 목록을 불러오는 중 오류가 발생했습니다.",
      },
    }
  }
}

// Update block list (add or remove PIDs)
export async function updateBlockList(
  type: "chinese" | "hack" | "lag" | "family",
  data: BlockListUpdateRequest,
): Promise<BlockListUpdateResponse | ApiError> {
  try {
    const response = await fetch(`/api/v1/block/list?type=${type}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Include session cookies and CSRF token
      body: JSON.stringify(data),
    })

    const result = await response.json()
    return result
  } catch (error) {
    console.error("[v0] Failed to update block list:", error)
    return {
      ok: false,
      error: {
        code: "NETWORK_ERROR",
        message: "차단 목록 업데이트 중 오류가 발생했습니다.",
      },
    }
  }
}

// Add PIDs to block list
export async function addToBlockList(
  type: "chinese" | "hack" | "lag" | "family",
  pids: string[],
): Promise<BlockListUpdateResponse | ApiError> {
  return updateBlockList(type, { op: "add", pids })
}

// Remove PIDs from block list
export async function removeFromBlockList(
  type: "chinese" | "hack" | "lag" | "family",
  pids: string[],
): Promise<BlockListUpdateResponse | ApiError> {
  return updateBlockList(type, { op: "remove", pids })
}

// Get all block lists
export async function getAllBlockLists(): Promise<Record<string, string[]>> {
  try {
    const types: Array<"chinese" | "hack" | "lag" | "family"> = ["chinese", "hack", "lag", "family"]
    const results = await Promise.all(
      types.map(async (type) => {
        const result = await getBlockList(type)
        return { type, data: result.ok ? result.data : [] }
      }),
    )

    const blockLists: Record<string, string[]> = {}
    results.forEach(({ type, data }) => {
      blockLists[type] = data
    })

    return blockLists
  } catch (error) {
    console.error("[v0] Failed to fetch all block lists:", error)
    return {
      chinese: [],
      hack: [],
      lag: [],
      family: [],
    }
  }
}
