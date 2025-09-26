import html2canvas from 'html2canvas';
import { message } from 'antd';

export interface DownloadPdfOptions {
  elementId: string;
  fileName: string;
  scale?: number;
  backgroundColor?: string;
  pageFormat?: 'a4' | 'a3' | 'letter';
  orientation?: 'p' | 'l'; // portrait or landscape
}

/**
 * 将指定元素导出为PDF
 * @param options 导出配置选项
 * @returns Promise<boolean> 导出是否成功
 */
export const downloadElementAsPdf = async (options: DownloadPdfOptions): Promise<boolean> => {
  try {
    const {
      elementId,
      fileName,
      scale = 2,
      backgroundColor = '#ffffff',
      pageFormat = 'a4',
      orientation = 'l',
    } = options;

    // 动态导入 jsPDF 避免 webpack 解析问题
    const { jsPDF } = await import('jspdf');

    // 获取要导出的内容元素
    const element = document.getElementById(elementId);
    if (!element) {
      message.error('未找到要导出的内容');
      return false;
    }

    // 为PDF导出添加特殊样式类
    element.classList.add('pdf-export');
    document.body.classList.add('pdf-export-mode');

    // 等待样式应用
    await new Promise(resolve => setTimeout(resolve, 100));

    // 使用 html2canvas 将元素转换为 canvas
    const canvas = await html2canvas(element, {
      scale, // 提高清晰度
      useCORS: true,
      allowTaint: true,
      backgroundColor,
      width: element.scrollWidth,
      height: element.scrollHeight,
      logging: false,
    });

    // 创建 PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF(orientation, 'mm', pageFormat); // eslint-disable-line new-cap

    // 计算图片在PDF中的尺寸
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 10;

    // 如果内容高度超过一页，需要分页处理
    const pageHeight = pdfHeight - 20; // 留出边距
    const scaledHeight = imgHeight * ratio;

    if (scaledHeight <= pageHeight) {
      // 单页内容
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, scaledHeight);
    } else {
      // 多页内容
      let yPosition = imgY;
      let remainingHeight = scaledHeight;

      while (remainingHeight > 0) {
        pdf.addImage(imgData, 'PNG', imgX, yPosition, imgWidth * ratio, scaledHeight);
        remainingHeight -= pageHeight;

        if (remainingHeight > 0) {
          pdf.addPage();
          yPosition = -remainingHeight;
        }
      }
    }

    // 下载PDF
    pdf.save(fileName);

    // 清理样式类
    element.classList.remove('pdf-export');
    document.body.classList.remove('pdf-export-mode');

    message.success('PDF下载成功');
    return true;
  } catch (error) {
    // 确保在出错时也清理样式类
    const element = document.getElementById(options.elementId);
    if (element) {
      element.classList.remove('pdf-export');
    }
    document.body.classList.remove('pdf-export-mode');

    message.error('PDF生成失败，请重试');
    return false;
  }
};

/**
 * 生成默认的文件名
 * @param prefix 文件名前缀
 * @param suffix 文件名后缀，默认为当前日期
 * @returns 生成的文件名
 */
export const generateFileName = (prefix: string, suffix?: string): string => {
  const dateStr = suffix || new Date().toLocaleDateString();
  return `${prefix}_${dateStr}.pdf`;
};
