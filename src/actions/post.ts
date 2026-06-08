"use server";

export async function createPostAction(formData: FormData): Promise<{ success: boolean, data: string }> {
    const imgFile = formData.get("img") as File;

    if (!imgFile || imgFile.size === 0) {
        return { success: false, data: "Nenhuma imagem foi selecionada."};
    }

    const imgbbFormData = new FormData();
    imgbbFormData.append("image", imgFile);

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const response = await fetch(`${baseUrl}/api/upload-image`, {
        method: "POST",
        body: imgbbFormData,
    } as RequestInit);

    const data = await response.json();
    const dataUrl: string = data.data?.url;

    if (!response.ok || !data.success || !data.data) {
        console.error("Erro retornado pelo ImgBB:", data);
        return {
            success: false,
            data: data.error?.message || "Falha na resposta  da API do ImgBB."
        };
    }

    // Retorna a URL para o frontend
    return { success: true, data: dataUrl };
}