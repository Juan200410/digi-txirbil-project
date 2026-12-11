type ModulePlaceholderProps = {
  title: string;
  description: string;
};

export function ModulePlaceholder({
  title,
  description,
}: ModulePlaceholderProps) {
  return (
    <section>
      <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
        Zona privada
      </p>
      <h1 className="mt-3 text-3xl font-black sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
        {description}
      </p>
      <div className="industrial-shadow mt-8 min-h-72 rounded-xl border border-dashed bg-card p-6">
        <p className="text-sm text-muted-foreground">
          Contenedor preparado para el desarrollo de este módulo.
        </p>
      </div>
    </section>
  );
}
