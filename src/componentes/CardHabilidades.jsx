
export default function CardHabilidades ({icone, titulo, subtitulo, cor}) {
    return (
        <div className="border border-gray-100 shadow w-35 h-30 flex flex-col justify-center items-center gap-2 rounded-xl ">
            <div className={`w-9 h-9 ${cor} flex items-center justify-center rounded-lg`}>
                {icone}
            </div>
            <div className="text-center ">
                <h1 className="font-semibold text-xs ">{titulo}</h1>
                <p className="text-gray-400 text-[10px]">{subtitulo}</p>
            </div>
        </div>
    )
}