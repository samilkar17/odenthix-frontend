"use client";

import * as React from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

export type CitaSheetMode = "create" | "edit";

export type CitaSheetData = {
  id?: string;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
};

type CitaSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: CitaSheetMode;
  initialDate?: Date;
  initialEvent?: CitaSheetData | null;
  onSave?: (data: CitaSheetData) => void;
};

export function CitaSheet({
  open,
  onOpenChange,
  mode,
  initialDate,
  initialEvent,
  onSave,
}: CitaSheetProps) {
  const [title, setTitle] = React.useState("");
  const [startDate, setStartDate] = React.useState("");
  const [startTime, setStartTime] = React.useState("09:00");
  const [endDate, setEndDate] = React.useState("");
  const [endTime, setEndTime] = React.useState("10:00");
  const [allDay, setAllDay] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      if (initialEvent) {
        setTitle(initialEvent.title);
        setStartDate(format(initialEvent.start, "yyyy-MM-dd"));
        setStartTime(
          initialEvent.allDay ? "09:00" : format(initialEvent.start, "HH:mm")
        );
        setEndDate(format(initialEvent.end, "yyyy-MM-dd"));
        setEndTime(
          initialEvent.allDay ? "10:00" : format(initialEvent.end, "HH:mm")
        );
        setAllDay(initialEvent.allDay ?? false);
      } else if (initialDate) {
        const d = format(initialDate, "yyyy-MM-dd");
        setStartDate(d);
        setEndDate(d);
        setStartTime("09:00");
        setEndTime("10:00");
        setTitle("");
        setAllDay(false);
      } else {
        const today = format(new Date(), "yyyy-MM-dd");
        setStartDate(today);
        setEndDate(today);
        setStartTime("09:00");
        setEndTime("10:00");
        setTitle("");
        setAllDay(false);
      }
    }
  }, [open, initialEvent, initialDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(`${startDate}T${startTime}`);
    const end = new Date(`${endDate}T${endTime}`);
    onSave?.({
      id: initialEvent?.id,
      title: title || "Sin título",
      start,
      end,
      allDay,
    });
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <SheetHeader>
            <SheetTitle>
              {mode === "edit" ? "Editar cita" : "Nueva cita"}
            </SheetTitle>
          </SheetHeader>
          <div className="mt-6 flex flex-col gap-6">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="title">Título</FieldLabel>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej: Revisión, Limpieza..."
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="startDate">Fecha inicio</FieldLabel>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </Field>
              {!allDay && (
                <Field>
                  <FieldLabel htmlFor="startTime">Hora inicio</FieldLabel>
                  <Input
                    id="startTime"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </Field>
              )}
              <Field>
                <FieldLabel htmlFor="endDate">Fecha fin</FieldLabel>
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </Field>
              {!allDay && (
                <Field>
                  <FieldLabel htmlFor="endTime">Hora fin</FieldLabel>
                  <Input
                    id="endTime"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </Field>
              )}
              <Field orientation="horizontal">
                <input
                  id="allDay"
                  type="checkbox"
                  checked={allDay}
                  onChange={(e) => setAllDay(e.target.checked)}
                  className="rounded border-input"
                />
                <FieldLabel htmlFor="allDay">Todo el día</FieldLabel>
              </Field>
            </FieldGroup>
          </div>
          <SheetFooter className="mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
