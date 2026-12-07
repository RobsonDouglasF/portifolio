

export default function CardSobreMim ({titulo, subtitulo, icone}) {
    return (
        <div className="bg-white rounded-xl p-3 flex gap-3 text-gray-900 items-center shadow">
            <div className="w-9 h-9 bg-cyan-100 flex items-center justify-center rounded">
                {icone}
            </div>
            <div className="">
                <h2 className="font-bold">{titulo}</h2>
                <p className="text-gray-500 text-sm">{subtitulo}</p>
            </div>
        </div>
    )
}