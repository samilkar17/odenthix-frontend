"use client";

import * as React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import type {
  EventClickArg,
  DatesSetArg,
  DateSelectArg,
} from "@fullcalendar/core";
import type { DateClickArg } from "@fullcalendar/interaction";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CitaSheet, type CitaSheetData } from "./_components/cita-sheet";

const DEMO_EVENTS = [
  {
    title: "Planificación anual",
    start: "2026-01-07",
    end: "2026-01-09",
    backgroundColor: "oklch(0.55 0.18 252)", // azul más intenso
    borderColor: "oklch(0.48 0.20 252)",
  
  },
  {
    title: "Revisión presupuestaria trimestral",
    start: "2026-01-18",
    backgroundColor: "oklch(0.60 0.20 50)", // naranja fuerte
    borderColor: "oklch(0.52 0.22 50)",
   
  },
  {
    title: "Entrega proyecto 13:00",
    start: "2026-01-22",
    backgroundColor: "oklch(0.58 0.19 95)", // verde/amarillo más profundo
    borderColor: "oklch(0.50 0.21 95)",
  
  },
  {
    title: "Reunión equipo 10:00",
    start: "2026-01-31",
    backgroundColor: "oklch(0.55 0.18 252)",
    borderColor: "oklch(0.48 0.20 252)",
   
  },
];


const VIEW_OPTIONS = [
  { value: "dayGridMonth", label: "Mes" },
  { value: "timeGridWeek", label: "Semana" },
  { value: "listWeek", label: "Lista" },
] as const;

type ViewType = (typeof VIEW_OPTIONS)[number]["value"];

export default function ReservationsPage() {
  const calendarRef = React.useRef<FullCalendar>(null);
  const [currentTitle, setCurrentTitle] = React.useState("");
  const [currentView, setCurrentView] = React.useState<ViewType>("dayGridMonth");
  const [events, setEvents] = React.useState(DEMO_EVENTS);

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [sheetMode, setSheetMode] = React.useState<"create" | "edit">("create");
  const [sheetDate, setSheetDate] = React.useState<Date | undefined>();
  const [sheetEvent, setSheetEvent] = React.useState<CitaSheetData | null>(null);

  const handleDatesSet = React.useCallback((arg: DatesSetArg) => {
    setCurrentTitle(arg.view.title);
  }, []);

  const openSheetForNew = React.useCallback((date?: Date) => {
    setSheetMode("create");
    setSheetDate(date);
    setSheetEvent(null);
    setSheetOpen(true);
  }, []);

  const openSheetForEdit = React.useCallback((event: CitaSheetData) => {
    setSheetMode("edit");
    setSheetDate(undefined);
    setSheetEvent(event);
    setSheetOpen(true);
  }, []);

  const handleEventClick = React.useCallback(
    (info: EventClickArg) => {
      info.jsEvent.preventDefault();
      openSheetForEdit({
        id: info.event.id,
        title: info.event.title,
        start: info.event.start!,
        end: info.event.end ?? info.event.start!,
        allDay: info.event.allDay,
      });
    },
    [openSheetForEdit]
  );

  const handleDateClick = React.useCallback(
    (info: DateClickArg) => {
      openSheetForNew(info.date);
    },
    [openSheetForNew]
  );

  const handleSelect = React.useCallback(
    (info: DateSelectArg) => {
      openSheetForNew(info.start);
    },
    [openSheetForNew]
  );

  const handleSaveCita = React.useCallback(
    (data: CitaSheetData) => {
      setEvents((prev) => {
        if (sheetMode === "edit" && data.id) {
          return prev.map((e) =>
            String((e as { id?: string }).id) === data.id
              ? {
                  ...e,
                  id: data.id,
                  title: data.title,
                  start: data.start.toISOString().slice(0, 16),
                  end: data.end.toISOString().slice(0, 16),
                }
              : e
          );
        }
        return [
          ...prev,
          {
            id: `evt-${Date.now()}`,
            title: data.title,
            start: data.start.toISOString().slice(0, 16),
            end: data.end.toISOString().slice(0, 16),
            backgroundColor: "oklch(0.809 0.105 251.813)",
            borderColor: "oklch(0.809 0.105 251.813)",
          },
        ];
      });
    },
    [sheetMode]
  );

  const handlePrev = () => calendarRef.current?.getApi().prev();
  const handleNext = () => calendarRef.current?.getApi().next();
  const handleToday = () => calendarRef.current?.getApi().today();
  const handleViewChange = (value: ViewType) => {
    setCurrentView(value);
    calendarRef.current?.getApi().changeView(value);
  };

  return (
    <div className="flex h-full min-h-[calc(100vh-10rem)] flex-col px-2 py-3">
      {/* Toolbar personalizado: título junto a botones, Select vistas, + Nueva cita */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size={"sm"}
              onClick={handleToday}
              className="shrink-0"
            >
              Hoy
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={handlePrev}
              className="shrink-0"
            >
              <IconChevronLeft className="size-4" />
              <span className="sr-only">Anterior</span>
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={handleNext}
              className="shrink-0"
            >
              <IconChevronRight className="size-4" />
              <span className="sr-only">Siguiente</span>
            </Button>
          </div>
          <span className="text-foreground ml-2 shrink-0 text-base font-medium capitalize">
            {currentTitle || "Cargando…"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={currentView}
            onValueChange={(v) => handleViewChange(v as ViewType)}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Vista" />
            </SelectTrigger>
            <SelectContent>
              {VIEW_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            onClick={() => openSheetForNew()}
            className="bg-foreground text-background shrink-0 hover:opacity-90"
          >
            + Nueva cita
          </Button>
        </div>
      </div>

      <div className="fc-citas-container min-h-[500px] flex-1">
        <FullCalendar
          ref={calendarRef}
          plugins={[
            dayGridPlugin,
            timeGridPlugin,
            interactionPlugin,
            listPlugin,
          ]}
          height="100%"
          initialView="dayGridMonth"
          locale="es"
          headerToolbar={false}
          nowIndicator={true}
          editable={true}
          selectable={true}
          selectMirror={true}
          events={events}
          firstDay={0}
          datesSet={handleDatesSet}
          eventClick={handleEventClick}
          dateClick={handleDateClick}
          select={handleSelect}
        />
      </div>

      <CitaSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        mode={sheetMode}
        initialDate={sheetDate}
        initialEvent={sheetEvent}
        onSave={handleSaveCita}
      />
    </div>
  );
}
