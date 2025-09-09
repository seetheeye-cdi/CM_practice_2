export interface CartProduct {
  id: string;
  name: string;
  price: number; // 단가 (원)
  quantity: number; // 수량 (최소 1)
  image: string; // public 경로
  stock?: number; // 선택 사항: 재고 한도
}


