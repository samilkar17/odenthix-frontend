import { IconDental } from '@tabler/icons-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-lg">
        <IconDental stroke={2} size={24} />
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold">Odenthix</span>
        <span className="text-xs text-muted-foreground">Plataforma operativa para clínicas odontológicas</span>
      </div>
    </div>
  );
}