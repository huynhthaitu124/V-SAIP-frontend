"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MessageSquare, 
  Settings, 
  Puzzle, 
  Zap, 
  History, 
  Paperclip, 
  Mic, 
  Send,
  MoreVertical,
  ChevronDown,
  FileText,
  Clock,
  Sparkles,
  Search,
  PanelRightClose,
  PanelRightOpen,
  Share,
  LayoutGrid,
  Copy,
  Download,
  X,
  Code,
  Pin,
  Disc,
  Triangle,
  PanelRight
} from "lucide-react";

export default function AgentLayout() {
  const [activeArtifact, setActiveArtifact] = useState<number | null>(null);
  const [hasChatted, setHasChatted] = useState<boolean>(false);
  const [isAgentLoading, setIsAgentLoading] = useState<boolean>(false);

  useEffect(() => {
    if (hasChatted) {
      setIsAgentLoading(true);
      const timer = setTimeout(() => {
        setIsAgentLoading(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [hasChatted]);

  return (
    <div className="flex h-screen w-full bg-[#F5F5F5] text-foreground font-sans overflow-hidden p-2 gap-2">
      
      {/* Very Left Navigation Icons */}
      <div className="w-[52px] flex-shrink-0 flex flex-col items-center py-4 gap-2 bg-transparent h-full border-r border-black/5 pr-2 mr-1">
        <div className="w-8 h-8 rounded-full bg-blue-500 mb-4 shadow shrink-0"></div>
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-black text-white hover:bg-black/80"><MessageSquare size={18} /></Button>
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-black/5"><History size={18} /></Button>
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-black/5"><Zap size={18} /></Button>
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-black/5"><Puzzle size={18} /></Button>
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-black/5"><LayoutGrid size={18} /></Button>
        <div className="mt-auto flex flex-col gap-2">
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-black/5"><Settings size={18} /></Button>
          <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 font-bold flex items-center justify-center text-xs mx-auto mb-2">S</div>
        </div>
      </div>

      {/* History Sidebar */}
      <div className="w-[240px] flex-shrink-0 flex flex-col bg-transparent h-full hidden md:flex">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-lg">Trò chuyện</span>
          </div>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-black/5">
            <Search size={18} />
          </Button>
        </div>

        <div className="px-4 pb-4">
          <Button className="w-full justify-center gap-2 rounded-full font-medium h-12 shadow-md bg-black text-white hover:bg-black/90">
            <Sparkles size={16} />
            Tạo mới
          </Button>
        </div>

        <ScrollArea className="flex-1 px-2">
          <div className="space-y-6 pb-4">
            
            <div className="space-y-1">
              <h3 className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Hồ sơ lưu trữ</span>
                <ChevronDown size={14} />
              </h3>
              <Button variant="ghost" className="w-full justify-between h-10 text-sm font-normal rounded-xl hover:bg-white/60">
                <div className="flex items-center gap-3 truncate">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">L</div>
                  <span className="truncate">Lịch học (Bạn A)</span>
                </div>
                <MoreVertical size={14} className="text-muted-foreground opacity-50" />
              </Button>
              <Button variant="ghost" className="w-full justify-between h-10 text-sm font-normal rounded-xl hover:bg-white/60">
                <div className="flex items-center gap-3 truncate">
                  <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-[10px] font-bold">B</div>
                  <span className="truncate">Bảng điểm (Bạn B)</span>
                </div>
                <MoreVertical size={14} className="text-muted-foreground opacity-50" />
              </Button>
              <Button variant="ghost" className="w-full justify-between h-10 text-sm font-normal rounded-xl hover:bg-white/60">
                <div className="flex items-center gap-3 truncate">
                  <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-[10px] font-bold">T</div>
                  <span className="truncate">Tuyển sinh 2024</span>
                </div>
                <MoreVertical size={14} className="text-muted-foreground opacity-50" />
              </Button>
            </div>

            <div className="space-y-1">
              <h3 className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Hôm nay</span>
                <ChevronDown size={14} />
              </h3>
              {[
                "Hướng dẫn đăng ký tín chỉ học kỳ 1...", 
                "Thủ tục xin cấp bảng điểm tạm thời...", 
                "Quy trình nộp học phí trực tuyến..."
              ].map((item, i) => (
                <Button key={i} variant="ghost" className="w-full justify-start h-9 text-sm font-normal text-muted-foreground hover:text-foreground hover:bg-white/60 rounded-xl">
                  <span className="truncate block overflow-hidden text-ellipsis whitespace-nowrap">{item}</span>
                </Button>
              ))}
            </div>

            <div className="space-y-1">
              <h3 className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Hôm qua</span>
              </h3>
              {[
                "Hướng dẫn bảo lưu kết quả học tập...", 
                "Mẫu đơn xin phúc khảo điểm thi..."
              ].map((item, i) => (
                <Button key={i} variant="ghost" className="w-full justify-start h-9 text-sm font-normal text-muted-foreground hover:text-foreground hover:bg-white/60 rounded-xl">
                  <span className="truncate block overflow-hidden text-ellipsis whitespace-nowrap">{item}</span>
                </Button>
              ))}
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex min-w-0">
        
        {/* Center - Main Chat Area */}
        <div className={`flex-1 flex flex-col relative bg-white shadow-sm border border-black/5 overflow-hidden transition-all duration-300 ${activeArtifact !== null ? 'rounded-l-[2rem] rounded-r-none border-r-0' : 'rounded-[2rem]'}`}>
          {/* Top Info Bar */}
        <div className="h-16 flex items-center justify-between px-6 bg-white z-10 shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              V-SAIP <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-muted text-muted-foreground uppercase tracking-wider ml-1">Plus</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hidden sm:flex rounded-full px-4 border-black/10 font-medium">
              Cấu hình <Settings size={14} className="ml-2 opacity-70" />
            </Button>
            <Button variant="ghost" size="sm" className="hidden sm:flex rounded-full font-medium text-muted-foreground hover:text-foreground hover:bg-black/5">
              Chia sẻ <Share size={14} className="ml-2" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setActiveArtifact(activeArtifact ? null : 1)} 
              className={`rounded-full hover:bg-black/5 ml-1 ${activeArtifact ? 'text-foreground bg-black/5' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <PanelRight size={18} />
            </Button>
          </div>
        </div>

        {/* Chat Content */}
        <div className="flex-1 min-h-0 relative">
          
          {/* Sticky Artifacts Card (Top Right) */}
          {!activeArtifact && hasChatted && !isAgentLoading && (
            <div className="absolute top-4 right-4 z-20 w-[240px] bg-white/90 backdrop-blur-sm rounded-2xl border border-black/5 shadow-lg p-3 flex flex-col gap-3 pointer-events-auto transition-all duration-300">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tài liệu đính kèm</span>
                <Pin size={12} className="text-muted-foreground opacity-50" />
              </div>

              <div className="flex flex-col gap-2">
                <div onClick={() => setActiveArtifact(1)} className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 border border-black/10 bg-white">
                    <FileText size={10} className="text-foreground" />
                  </div>
                  <span className="text-xs truncate text-foreground font-medium group-hover:text-blue-600 transition-colors">To-trinh-xin-cap-phep.pdf</span>
                </div>

                <div onClick={() => setActiveArtifact(2)} className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 bg-red-100 text-red-600 border border-red-200">
                    <span className="text-[7px] font-bold">PDF</span>
                  </div>
                  <span className="text-xs truncate text-foreground font-medium group-hover:text-blue-600 transition-colors">Bieu-mau-dang-ky-KD.pdf</span>
                </div>

                <div onClick={() => setActiveArtifact(3)} className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 border border-black/10 bg-white">
                    <FileText size={10} className="text-foreground" />
                  </div>
                  <span className="text-xs truncate text-foreground font-medium group-hover:text-blue-600 transition-colors">Quy-trinh-nop-thue.md</span>
                </div>

                <div className="mt-1">
                  <span className="text-[10px] text-muted-foreground hover:text-foreground cursor-pointer transition-colors font-medium">Xem thêm 3 tài liệu</span>
                </div>
              </div>

              <div className="h-px w-full bg-border/60 my-0.5"></div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Nguồn trích xuất</span>
                <div className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 text-slate-600">
                    <Disc size={14} />
                  </div>
                  <span className="text-xs text-foreground font-medium group-hover:text-blue-600 transition-colors">Cổng Dịch vụ công Quốc gia</span>
                </div>
                <div className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 text-blue-500">
                    <Triangle size={14} className="fill-green-500" />
                  </div>
                  <span className="text-xs text-foreground font-medium group-hover:text-blue-600 transition-colors">Luật Doanh nghiệp 2020</span>
                </div>
              </div>
            </div>
          )}

          <div className="h-full px-4 sm:px-8 overflow-y-auto [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <div className={`mx-auto w-full flex flex-col transition-all duration-300 ${!hasChatted ? 'max-w-4xl items-center justify-center min-h-[60vh] gap-8 pb-10 pt-10' : `max-w-5xl gap-6 pt-12 pb-10 ${activeArtifact === null ? 'pr-[250px]' : ''}`}`}>
              
              {!hasChatted ? (
                <>
                  {/* Welcome UI */}
                  <div className="text-center space-y-4 mb-8">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-blue-300 mx-auto shadow-lg mb-6"></div>
                    <h1 className="text-4xl font-semibold tracking-tight">Xin chào <span className="inline-block animate-wave">👋</span></h1>
                    <p className="text-muted-foreground text-lg">Bạn cần hỗ trợ gì về thông tin học vụ hôm nay?</p>
                  </div>
            
            {/* Tasks / Suggested Prompts Grid */}
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 w-full">
              {/* Card 1 */}
              <div className="bg-[#1C1F26] text-white p-5 rounded-2xl flex flex-col justify-start min-h-[160px] shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <div className="flex items-start justify-between mb-3 relative z-10 gap-2 flex-wrap sm:flex-nowrap">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs shrink-0">H</div>
                    <span className="text-sm font-medium truncate">Học vụ</span>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-blue-600 text-[10px] font-bold whitespace-nowrap shrink-0">Cố vấn</span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed relative z-10">
                  Hỗ trợ rà soát lịch học, tra cứu quy chế đào tạo và thông tin học vụ mới nhất.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white border border-border p-5 rounded-2xl flex flex-col justify-between min-h-[160px] shadow-sm">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-foreground hover:text-blue-600 cursor-pointer transition-colors">
                    <FileText size={16} className="text-muted-foreground" />
                    <span>Tra cứu quy chế đào tạo</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground hover:text-blue-600 cursor-pointer transition-colors">
                    <Search size={16} className="text-muted-foreground" />
                    <span>Kiểm tra tiến độ học tập</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground hover:text-blue-600 cursor-pointer transition-colors">
                    <MessageSquare size={16} className="text-muted-foreground" />
                    <span>Hướng dẫn đăng ký môn học</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-muted-foreground">Tác vụ</span>
                  <span className="text-xs text-blue-600 font-medium cursor-pointer">Xem tất cả</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white border border-border p-5 rounded-2xl flex flex-col justify-between min-h-[160px] shadow-sm">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium leading-relaxed pr-4">
                    Thời gian giải quyết đơn xin phúc khảo điểm thi là bao lâu và cần những biểu mẫu gì?
                  </p>
                  <Button variant="ghost" size="icon" className="h-6 w-6 -mt-1 -mr-1 shrink-0 text-muted-foreground">
                    <MoreVertical size={14} />
                  </Button>
                </div>
                <div className="mt-4">
                  <span className="text-xs text-muted-foreground">Câu hỏi gợi ý</span>
                </div>
              </div>
            </div>

            {/* Quick Actions Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
              <Button variant="outline" className="rounded-full bg-white border-border shadow-sm h-10 px-5 text-sm gap-2 text-foreground font-normal hover:bg-slate-50">
                <div className="w-5 h-5 rounded flex items-center justify-center bg-pink-100 text-pink-600"><FileText size={12} /></div>
                Đăng ký học phần
              </Button>
              <Button variant="outline" className="rounded-full bg-white border-border shadow-sm h-10 px-5 text-sm gap-2 text-foreground font-normal hover:bg-slate-50">
                <div className="w-5 h-5 rounded flex items-center justify-center bg-blue-100 text-blue-600"><Zap size={12} /></div>
                Tra cứu học phí
              </Button>
              <Button variant="outline" className="rounded-full bg-white border-border shadow-sm h-10 px-5 text-sm gap-2 text-foreground font-normal hover:bg-slate-50">
                <div className="w-5 h-5 rounded flex items-center justify-center bg-orange-100 text-orange-600"><Puzzle size={12} /></div>
                Cổng Sinh viên
              </Button>
              <Button variant="outline" className="rounded-full bg-white border-border shadow-sm h-10 px-5 text-sm gap-2 text-foreground font-normal hover:bg-slate-50">
                <div className="w-5 h-5 rounded flex items-center justify-center bg-green-100 text-green-600"><History size={12} /></div>
                Biểu mẫu Khảo thí
              </Button>
            </div>
            </>
            ) : (
              <>
                {/* User Message */}
                <div className="flex items-start gap-4 w-full flex-row-reverse mt-4">
                  <div className="w-8 h-8 rounded-full bg-slate-200 shrink-0 flex items-center justify-center font-bold text-xs text-slate-600">U</div>
                  <div className="bg-slate-100 text-slate-800 rounded-2xl rounded-tr-sm p-4 max-w-[80%] text-[14px] leading-relaxed shadow-sm">
                    Làm sao để đăng ký phúc khảo điểm thi trực tuyến?
                  </div>
                </div>

                {/* Agent Loading Message */}
                <div className="flex items-start gap-4 w-full mt-2">
                  <div className="w-8 h-8 rounded-full bg-[#1C1F26] shrink-0 flex items-center justify-center text-white shadow-sm mt-1">
                    <Sparkles size={14} />
                  </div>
                  <div className="flex flex-col gap-2 w-full max-w-[90%]">
                    <span className="font-semibold text-sm">V-SAIP</span>
                    
                    {isAgentLoading ? (
                      <div className="flex items-center gap-1.5 h-10 px-2">
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    ) : (
                      <div className="text-[14px] leading-relaxed text-foreground mt-1">
                        <p className="mb-3">Để đăng ký phúc khảo điểm thi trực tuyến, bạn cần chuẩn bị các hồ sơ sau:</p>
                        <ul className="list-disc pl-5 mb-3 space-y-1">
                          <li>Đơn xin phúc khảo điểm thi (theo mẫu).</li>
                          <li>Bản sao thẻ sinh viên.</li>
                          <li>Biên lai nộp lệ phí phúc khảo.</li>
                          <li>Ảnh chụp minh chứng (nếu có sự cố hệ thống lúc làm bài).</li>
                        </ul>
                        <p>Tôi đã đính kèm cẩm nang hướng dẫn và quy định của Phòng Khảo thí ở tài liệu bên phải, bạn có thể tham khảo thêm nhé.</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
          </div>
      </div>

        {/* Chat Input */}
        <div className="p-4 sm:p-6 bg-white shrink-0">
          <div className={`mx-auto w-full flex flex-col gap-3 transition-all duration-300 ${!hasChatted ? 'max-w-4xl' : `max-w-5xl ${activeArtifact === null ? 'pr-[250px]' : ''}`}`}>
            <div className="bg-[#F9FAFB] border border-black/5 rounded-[2rem] p-2 flex flex-col shadow-inner transition-colors focus-within:bg-white focus-within:border-black/20 focus-within:shadow-md">
              <Input 
                placeholder="Nhập nội dung cần hỗ trợ..." 
                className="border-0 focus-visible:ring-0 shadow-none bg-transparent min-h-[50px] px-4 text-base font-medium placeholder:text-muted-foreground/70"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    setHasChatted(true);
                  }
                }}
              />
              <div className="flex items-center justify-between px-2 pb-2">
                <div className="flex items-center">
                  <Button variant="outline" size="sm" className="rounded-full bg-white border-border text-foreground font-medium gap-2 shadow-sm h-9">
                    Nguồn dữ liệu <ChevronDown size={14} className="text-muted-foreground" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="rounded-full text-foreground font-medium gap-2 h-9 hover:bg-black/5">
                    <Paperclip size={14} className="text-muted-foreground" /> Đính kèm
                  </Button>
                  <Button variant="ghost" size="sm" className="rounded-full text-foreground font-medium gap-2 h-9 hover:bg-black/5">
                    <Mic size={14} className="text-muted-foreground" /> Giọng nói
                  </Button>
                  <Button 
                    size="sm" 
                    className="rounded-full bg-black text-white hover:bg-black/90 font-medium px-5 h-9 ml-1"
                    onClick={() => setHasChatted(true)}
                  >
                    <Zap size={14} className="mr-2" /> Gửi
                  </Button>
                </div>
              </div>
            </div>
            <div className="text-center">
              <span className="text-[11px] text-muted-foreground">
                AI có thể cung cấp thông tin chưa chính xác, vui lòng đối chiếu với Quy chế đào tạo của nhà trường. <a href="#" className="underline">Chính sách bảo mật & V-SAIP</a>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Artifact Viewer Panel (Expands when an artifact is clicked) */}
      {activeArtifact !== null && (
        <div className="w-[500px] flex-shrink-0 flex flex-col bg-white shadow-sm border border-black/5 overflow-hidden transition-all duration-300 rounded-r-[2rem] rounded-l-none border-l border-black/5">
          {/* Artifact Header */}
          <div className="flex items-center justify-between p-4 border-b border-black/5 bg-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1C1F26] text-white flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Văn bản — Hướng dẫn học vụ</span>
                <span className="text-xs text-muted-foreground">Tài liệu Markdown • Vừa cập nhật</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-black/5 h-8 w-8"><Copy size={16} /></Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-black/5 h-8 w-8"><Download size={16} /></Button>
              <Button variant="ghost" size="icon" onClick={() => setActiveArtifact(null)} className="text-muted-foreground hover:bg-black/5 h-8 w-8 ml-1"><X size={18} /></Button>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="flex items-center gap-6 px-6 bg-white border-b border-black/5 text-sm font-medium">
            <div className="pb-3 pt-3 border-b-2 border-[#1C1F26] text-foreground flex items-center gap-2 cursor-pointer">
              <FileText size={16} /> Xem trước
            </div>
            <div className="pb-3 pt-3 border-b-2 border-transparent text-muted-foreground hover:text-foreground flex items-center gap-2 cursor-pointer transition-colors">
              <Code size={16} /> Mã nguồn
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 bg-white p-6 overflow-y-auto [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-8 shadow-sm max-w-2xl mx-auto space-y-6 text-slate-800">
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold mb-2 text-black uppercase">Cẩm nang học vụ</h1>
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Đăng ký phúc khảo điểm thi</p>
              </div>
              
              <h2 className="text-lg font-bold mt-8 mb-2 text-black">1. Mục đích và quy định chung</h2>
              <p className="text-base leading-relaxed text-justify">
                Tài liệu này hướng dẫn chi tiết các bước chuẩn bị và nộp đơn xin phúc khảo điểm thi dành cho sinh viên, thực hiện trực tuyến thông qua hệ thống Cổng thông tin Sinh viên.
              </p>

              <h2 className="text-lg font-bold mt-8 mb-2 text-black">2. Các bước thực hiện và Hồ sơ</h2>
              <p className="text-base leading-relaxed">
                Sinh viên cần chuẩn bị đầy đủ các giấy tờ sau dưới dạng bản điện tử (định dạng PDF hoặc Docx):
              </p>
              <ul className="list-disc pl-5 space-y-2 text-base">
                <li><strong>Đơn xin phúc khảo:</strong> Điền đầy đủ thông tin theo mẫu của phòng Khảo thí.</li>
                <li><strong>Bản sao Thẻ sinh viên:</strong> Bản chụp rõ nét 2 mặt.</li>
                <li><strong>Biên lai lệ phí:</strong> Nộp lệ phí qua cổng thanh toán của trường.</li>
                <li><strong>Minh chứng bổ sung:</strong> Ảnh chụp màn hình điểm số hoặc bài thi (nếu có).</li>
              </ul>

              <div className="bg-[#F2F0E6] p-6 rounded-xl text-sm leading-relaxed my-6 text-black border border-[#E5E0D8] flex items-start gap-4">
                <div className="text-amber-600 mt-0.5">⚠️</div>
                <div>
                  <strong>Lưu ý quan trọng:</strong> Thời gian giải quyết đơn phúc khảo là 07 ngày làm việc kể từ ngày nhận được đơn hợp lệ. Vui lòng kiểm tra trạng thái trên Cổng sinh viên.
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Toolbar */}
          <div className="p-3 border-t border-black/5 flex items-center justify-between bg-white text-xs text-muted-foreground shrink-0">
            <div className="flex items-center gap-2">
              <ChevronDown className="rotate-90" size={14} />
              <span className="font-medium text-foreground">v3</span> / 3
              <ChevronDown className="-rotate-90" size={14} />
            </div>
            <div className="flex items-center gap-3">
              <Paperclip size={14} />
              <Button size="sm" className="bg-[#1C1F26] text-white hover:bg-black/90 rounded-lg px-4 h-8 font-medium">Chỉnh sửa với AI</Button>
            </div>
          </div>
        </div>
      )}

      </div>

    </div>
  );
}
