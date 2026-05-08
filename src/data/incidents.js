export const incidents = [
  {
    id: 'FW-1048',
    type: 'line-stop',
    title: 'Línea 3 detenida',
    area: 'Empaque Secundario',
    line: 'Línea 3',
    employee: 'N/A',
    time: '08:42 AM',
    severity: 'Alta',
    status: 'Pendiente',
    camera: 'CAM-03',
    note: 'La cinta transportadora no registró movimiento durante 4 minutos consecutivos.'
  },
  {
    id: 'FW-1047',
    type: 'phone',
    title: 'Uso de celular detectado',
    area: 'Sellado',
    line: 'Línea 1',
    employee: 'Marcos Jiménez',
    time: '08:17 AM',
    severity: 'Media',
    status: 'Revisado',
    camera: 'CAM-01',
    note: 'Empleado observado usando el teléfono dentro del área restringida.'
  },
  {
    id: 'FW-1046',
    type: 'ppe',
    title: 'Falta de redecilla',
    area: 'Control de Calidad',
    line: 'Mesa QC-2',
    employee: 'Rosa Méndez',
    time: '07:55 AM',
    severity: 'Media',
    status: 'Pendiente',
    camera: 'CAM-07',
    note: 'La persona aparece sin redecilla visible en zona de inspección.'
  },
  {
    id: 'FW-1045',
    type: 'ppe',
    title: 'Mascarilla mal colocada',
    area: 'Despacho',
    line: 'Zona Carga',
    employee: 'Luis Tejada',
    time: '07:29 AM',
    severity: 'Baja',
    status: 'Corregido',
    camera: 'CAM-11',
    note: 'La mascarilla cubría parcialmente el rostro durante la manipulación de cajas.'
  },
  {
    id: 'FW-1044',
    type: 'line-stop',
    title: 'Micro parada recurrente',
    area: 'Troquelado',
    line: 'Línea 2',
    employee: 'N/A',
    time: '06:58 AM',
    severity: 'Alta',
    status: 'Pendiente',
    camera: 'CAM-05',
    note: 'Se detectaron tres paradas menores dentro de un intervalo de 20 minutos.'
  }
]

export const productionLines = [
  { name: 'Línea 1', product: 'Bandejas termoformadas', uptime: 94, state: 'Operando' },
  { name: 'Línea 2', product: 'Etiquetas alimentarias', uptime: 78, state: 'Atención' },
  { name: 'Línea 3', product: 'Empaques flexibles', uptime: 61, state: 'Detenida' },
  { name: 'QC-2', product: 'Inspección final', uptime: 88, state: 'Operando' }
]
