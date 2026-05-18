"use server";

export async function createPostAction(formData: FormData): Promise<{ success: boolean, data: string }> {
    const imgFile = formData.get("img") as File;

    if (!imgFile || imgFile.size === 0) {
        return { success: false, data: "Nenhuma imagem foi selecionada."};
    }

    const imgbbFormData = new FormData();
    imgbbFormData.append("image", imgFile);

    const apiKey = process.env.NEXT_PUBLIC_IMGBB_KEY;

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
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