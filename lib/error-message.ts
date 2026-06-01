/**
 * Supabase/네트워크 에러 객체 또는 메시지를 친절한 사용자용 한국어 메시지로 변환합니다.
 * 
 * @param error Supabase 또는 API 요청에서 발생한 에러 객체 혹은 에러 메시지
 * @returns 친절한 사용자 메시지 문자열
 */
export function getErrorMessage(error: any): string {
  if (!error) {
    return "일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }

  let code = "";
  let message = "";

  if (typeof error === "object") {
    code = error.code || "";
    // AuthApiError 등에서 message나 error_description이 있을 수 있습니다.
    message = error.message || error.error_description || "";
  } else if (typeof error === "string") {
    message = error;
  }

  const lowercaseMessage = message.toLowerCase();

  // 1. 42501 또는 row-level security -> "이 작업을 수행할 권한이 없습니다."
  if (
    code === "42501" || 
    lowercaseMessage.includes("row-level security") || 
    lowercaseMessage.includes("row level security") ||
    lowercaseMessage.includes("rls") || 
    lowercaseMessage.includes("insufficient_privilege")
  ) {
    return "이 작업을 수행할 권한이 없습니다.";
  }

  // 2. Failed to fetch -> "인터넷 연결을 확인해주세요."
  if (
    lowercaseMessage.includes("failed to fetch") || 
    lowercaseMessage.includes("network error") || 
    lowercaseMessage.includes("networkerror") ||
    lowercaseMessage.includes("network connection")
  ) {
    return "인터넷 연결을 확인해주세요.";
  }

  // 3. not found 계열 -> "요청한 게시글을 찾을 수 없습니다."
  if (
    code === "PGRST116" || 
    lowercaseMessage.includes("not found") || 
    lowercaseMessage.includes("no rows returned")
  ) {
    return "요청한 게시글을 찾을 수 없습니다.";
  }

  // 4. 추가적인 로그인/회원가입 친화적 에러 매핑 (UX 향상)
  if (lowercaseMessage.includes("invalid login credentials") || lowercaseMessage.includes("invalid_credentials")) {
    return "이메일 또는 비밀번호가 올바르지 않습니다.";
  }
  if (lowercaseMessage.includes("user already registered") || lowercaseMessage.includes("email_address_already_exists")) {
    return "이미 가입된 이메일 주소입니다.";
  }
  if (lowercaseMessage.includes("email not confirmed")) {
    return "이메일 인증이 필요합니다. 이메일 보관함을 확인해주세요.";
  }
  if (lowercaseMessage.includes("password should be")) {
    return "비밀번호 규격이 올바르지 않습니다.";
  }

  // 5. 기본값 -> "일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요."
  return "일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
}
